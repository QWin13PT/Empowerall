import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Container, DisplayHeading, Eyebrow, Text } from "@/components/ui";
import { approachSteps } from "@/content/approach";

export async function Approach() {
  const t = await getTranslations();
  const total = String(approachSteps.length).padStart(2, "0");

  return (
    <Section id="approach" labelledBy="approach-title">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <Eyebrow>{t("approach.eyebrow")}</Eyebrow>
              <DisplayHeading
                as="h2"
                id="approach-title"
                size="md"
                className="mt-4"
              >
                {t("approach.title")}
              </DisplayHeading>
              <Text tone="muted" className="mt-5">
                {t("approach.intro")}
              </Text>
            </Reveal>
          </div>
          <ol className="flex flex-col gap-10 lg:col-span-7">
            {approachSteps.map((step) => (
              <li key={step.id} className="border-border border-t pt-6">
                <p
                  aria-hidden="true"
                  className="text-body-sm text-text-muted font-sans tabular-nums"
                >
                  {t("approach.indexLabel", { current: step.index, total })}
                </p>
                <h3 className="text-heading-lg text-text mt-3 font-sans font-semibold text-balance">
                  {t(step.titleKey)}
                </h3>
                <p className="text-body text-text-muted lg:text-body-lg mt-3 max-w-narrow font-body text-pretty">
                  {t(step.bodyKey)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
