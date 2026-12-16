"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type NewsletterFormProps = {
  action: string;
  emailLabel: string;
  placeholder: string;
  submitLabel: string;
  consent: string;
};

export function NewsletterForm({
  action,
  emailLabel,
  placeholder,
  submitLabel,
  consent,
}: NewsletterFormProps) {
  return (
    <form
      action={action || undefined}
      method="post"
      target="_blank"
      className="flex w-full flex-col gap-3"
      onSubmit={(event) => {
        if (!action) {
          event.preventDefault();
        }
      }}
    >
      <div className="rounded-pill bg-surface duration-fast has-[input:user-invalid]:ring-accent focus-within:ring-focus-ring focus-within:ring-offset-surface-highlight flex items-center gap-2 p-1.5 shadow-sm transition-[box-shadow] ease-out focus-within:ring-2 focus-within:ring-offset-2 hover:shadow-md has-[input:user-invalid]:ring-2">
        <label htmlFor="newsletter-email" className="sr-only">
          {emailLabel}
        </label>
        <Input
          id="newsletter-email"
          type="email"
          name="EMAIL"
          required
          autoComplete="email"
          placeholder={placeholder}
          className="ps-4 pe-0 sm:ps-5 bg-transparent shadow-none hover:shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 user-invalid:ring-0"
        />
        <Button type="submit" className="shrink-0 px-4 sm:px-5">
          {submitLabel}
        </Button>
      </div>
      <p className="text-body-sm text-text-muted ps-5.5 sm:ps-6.5 font-body text-pretty">
        {consent}
      </p>
    </form>
  );
}
