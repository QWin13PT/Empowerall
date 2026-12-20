"use client";

import { useActionState } from "react";
import {
  subscribeToNewsletter,
  type NewsletterState,
  type NewsletterStatus,
} from "@/app/actions/newsletter";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type NewsletterFormProps = {
  emailLabel: string;
  placeholder: string;
  submitLabel: string;
  consent: string;
  messages: Record<Exclude<NewsletterStatus, "idle">, string>;
};

const initialState: NewsletterState = { status: "idle", email: "" };

export function NewsletterForm({
  emailLabel,
  placeholder,
  submitLabel,
  consent,
  messages,
}: NewsletterFormProps) {
  const [state, formAction, pending] = useActionState(
    subscribeToNewsletter,
    initialState,
  );

  return (
    <form action={formAction} className="flex w-full flex-col gap-3">
      <div className="rounded-pill bg-surface duration-fast has-[input:user-invalid]:ring-accent focus-within:ring-focus-ring focus-within:ring-offset-surface-highlight flex items-center gap-2 p-1.5 shadow-sm transition-[box-shadow] ease-out focus-within:ring-2 focus-within:ring-offset-2 hover:shadow-md has-[input:user-invalid]:ring-2">
        <label htmlFor="newsletter-email" className="sr-only">
          {emailLabel}
        </label>
        <Input
          key={state.email}
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          defaultValue={state.email}
          placeholder={placeholder}
          aria-invalid={state.status === "invalid" || undefined}
          aria-describedby="newsletter-status"
          className="bg-transparent ps-4 pe-0 shadow-none hover:shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 user-invalid:ring-0 sm:ps-5"
        />
        <div aria-hidden="true" className="hidden">
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </div>
        <Button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          className="shrink-0 px-4 sm:px-5"
        >
          {submitLabel}
        </Button>
      </div>
      <p
        id="newsletter-status"
        aria-live="polite"
        className="text-body-sm text-text ps-5.5 sm:ps-6.5 font-body font-medium text-pretty empty:hidden"
      >
        {state.status === "idle" ? null : messages[state.status]}
      </p>
      <p className="text-body-sm text-text-muted ps-5.5 sm:ps-6.5 font-body text-pretty">
        {consent}
      </p>
    </form>
  );
}
