import { getTranslations } from "next-intl/server";
import { FunderLink } from "@/components/layout/FunderLink";
import { Container, Eyebrow, Text } from "@/components/ui";
import { funders } from "@/content/funding";

export async function FundingAcknowledgement() {
  const t = await getTranslations();
  const european = funders.filter((funder) => funder.tier === "european");
  const national = funders.filter((funder) => funder.tier === "national");

  return (
    <div className="bg-bg py-12 lg:py-16">
      <Container width="wide" className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <Eyebrow>{t("footer.acknowledgement")}</Eyebrow>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
            {european.map((funder) => (
              <li key={funder.id}>
                <FunderLink {...funder} alt={t(funder.altKey)} />
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>{t("footer.nationalFunders")}</Eyebrow>
          <ul className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 lg:gap-x-12 xl:flex xl:justify-between">
            {national.map((funder) => (
              <li key={funder.id} className="flex min-w-0 items-center">
                <FunderLink {...funder} alt={t(funder.altKey)} />
              </li>
            ))}
          </ul>
        </div>
        <Text size="sm" tone="muted" className="max-w-content">
          {t("footer.fundingStatement")}
        </Text>
      </Container>
    </div>
  );
}
