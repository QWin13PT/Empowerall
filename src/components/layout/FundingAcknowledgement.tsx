import { getTranslations } from "next-intl/server";
import { FunderLink } from "@/components/layout/FunderLink";
import { Container, Eyebrow, Text } from "@/components/ui";
import { funders } from "@/content/funding";

export async function FundingAcknowledgement() {
  const t = await getTranslations();
  const groups = [
    funders.filter((funder) => funder.tier === "european"),
    funders.filter((funder) => funder.tier === "national"),
  ];

  return (
    <div className="bg-bg py-12 lg:py-16">
      <Container width="wide" className="flex flex-col gap-8">
        <Eyebrow>{t("footer.acknowledgement")}</Eyebrow>
        <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
          {groups.map((group) => (
            <ul
              key={group[0]?.tier}
              className="flex flex-wrap items-center gap-x-8 gap-y-6"
            >
              {group.map((funder) => (
                <li key={funder.id}>
                  <FunderLink {...funder} alt={t(funder.altKey)} />
                </li>
              ))}
            </ul>
          ))}
        </div>
        <Text size="xs" tone="subtle" className="max-w-content">
          {t("footer.fundingStatement")}
        </Text>
      </Container>
    </div>
  );
}
