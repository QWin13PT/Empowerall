import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Badge, Container, DisplayHeading, Text } from "@/components/ui";

export async function Farmers() {
  const t = await getTranslations();

  return (
    <Section id="farmers" labelledBy="farmers-title" tone="inverse">
      <Container width="wide">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-24">
          <DisplayHeading
            as="h2"
            id="farmers-title"
            size="md"
            className="text-text-inverse"
          >
            {t("farmers.title")}
          </DisplayHeading>
          <div className="max-w-narrow flex flex-col items-start gap-5">
            <Text size="lg" tone="inverseMuted">
              {t("farmers.body")}
            </Text>
            <Badge>{t("farmers.comingSoon")}</Badge>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
