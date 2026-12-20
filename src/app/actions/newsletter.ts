"use server";

import { createHash } from "node:crypto";
import { getMailchimpEnv } from "@/lib/env";

export type NewsletterStatus =
  | "idle"
  | "success"
  | "already"
  | "invalid"
  | "error";

export type NewsletterState = {
  status: NewsletterStatus;
  email: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(body: unknown, key: "title" | "status"): string {
  if (typeof body === "object" && body !== null && key in body) {
    const value: unknown = Reflect.get(body, key);
    return typeof value === "string" ? value : "";
  }
  return "";
}

export async function subscribeToNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const rawEmail = formData.get("email");
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";

  // Bots fill every field; real visitors never see this one.
  const honeypot = formData.get("company");
  if (typeof honeypot === "string" && honeypot !== "") {
    return { status: "success", email: "" };
  }

  if (email.length > 254 || !emailPattern.test(email)) {
    return { status: "invalid", email };
  }

  const env = getMailchimpEnv();
  if (!env) {
    return { status: "error", email };
  }

  const membersUrl = `https://${env.server}.api.mailchimp.com/3.0/lists/${env.audienceId}/members`;
  const memberUrl = `${membersUrl}/${createHash("md5").update(email.toLowerCase()).digest("hex")}`;
  const headers = {
    Authorization: `Basic ${Buffer.from(`empowerall:${env.apiKey}`).toString("base64")}`,
    "Content-Type": "application/json",
  };

  try {
    const created = await fetch(membersUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({ email_address: email, status: "pending" }),
      cache: "no-store",
    });

    if (created.ok) {
      return { status: "success", email: "" };
    }

    const title = readString(await created.json().catch(() => null), "title");

    if (title === "Invalid Resource") {
      return { status: "invalid", email };
    }

    if (title !== "Member Exists") {
      return { status: "error", email };
    }

    const existing = await fetch(memberUrl, { headers, cache: "no-store" });
    const current = readString(
      await existing.json().catch(() => null),
      "status",
    );

    if (current === "subscribed") {
      return { status: "already", email: "" };
    }

    // Unsubscribed or never confirmed: send a fresh confirmation email.
    const resent = await fetch(memberUrl, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ status: "pending" }),
      cache: "no-store",
    });

    return resent.ok
      ? { status: "success", email: "" }
      : { status: "error", email };
  } catch {
    return { status: "error", email };
  }
}
