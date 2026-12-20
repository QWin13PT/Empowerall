import { getTranslations } from "next-intl/server";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Container, Eyebrow, Heading, Text } from "@/components/ui";
export async function NewsletterBanner() {
  const t = await getTranslations("newsletter");

  return (
    <section
      aria-labelledby="newsletter-title"
      className="bg-surface-highlight py-12 sm:py-16 lg:py-20"
    >
      <Container
        width="wide"
        className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16"
      >
        <div className="flex flex-col gap-3">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <Heading as="h2" id="newsletter-title" size="lg">
            {t("title")}
          </Heading>
          <Text tone="muted">{t("body")}</Text>
        </div>
        <NewsletterForm
          emailLabel={t("emailLabel")}
          placeholder={t("placeholder")}
          submitLabel={t("submit")}
          consent={t("consent")}
          messages={{
            success: t("status.success"),
            already: t("status.already"),
            invalid: t("status.invalid"),
            error: t("status.error"),
          }}
        />
      </Container>
    </section>
  );
}
