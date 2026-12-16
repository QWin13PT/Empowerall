import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Container, DisplayHeading, Eyebrow, Text } from "@/components/ui";
import {
  partnerGroupHeadingKey,
  partnerGroupOrder,
  partners,
} from "@/content/partners";
import { PartnerGroups } from "./PartnerGroups";

export async function Partners() {
  const t = await getTranslations();

  const groups = partnerGroupOrder.map((groupId) => ({
    id: groupId,
    heading: t(partnerGroupHeadingKey[groupId]),
    partners: partners
      .filter((partner) => partner.group === groupId)
      .map((partner) => ({
        id: partner.id,
        name: t(partner.nameKey),
        href: partner.href,
        logos: partner.logos,
      })),
  }));

  return (
    <Section id="partners" labelledBy="partners-title">
      <Container width="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:order-2 lg:col-span-5 lg:self-start">
            <Reveal className="flex flex-col gap-10">
              <div>
                <Eyebrow>{t("partners.eyebrow")}</Eyebrow>
                <DisplayHeading
                  as="h2"
                  id="partners-title"
                  size="md"
                  className="mt-4"
                >
                  {t("partners.title")}
                </DisplayHeading>
                <Text tone="muted" className="mt-5">
                  {t("partners.intro")}
                </Text>
              </div>
              <div className="bg-bg-subtle rounded-xl p-6">
                <Text size="sm" className="font-semibold">
                  {t("partners.connected.eyebrow")}
                </Text>
                <Text tone="muted" size="sm" className="mt-1">
                  {t("partners.connected.body")}
                </Text>
              </div>
            </Reveal>
          </div>
          <Reveal className="lg:order-1 lg:col-span-7">
            <PartnerGroups groups={groups} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
