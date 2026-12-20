export type MailchimpEnv = {
  apiKey: string;
  audienceId: string;
  server: string;
};

/** Server-only: never import from a Client Component. Returns null until both variables are set. */
export function getMailchimpEnv(): MailchimpEnv | null {
  const apiKey = process.env.MAILCHIMP_API_KEY?.trim();
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID?.trim();

  if (!apiKey || !audienceId) {
    return null;
  }

  const server = apiKey.split("-").at(-1) ?? "";

  if (!/^[a-z]+\d+$/.test(server) || !/^[a-z0-9]+$/i.test(audienceId)) {
    return null;
  }

  return { apiKey, audienceId, server };
}
