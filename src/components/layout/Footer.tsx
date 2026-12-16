import { ArrowUp, Mail } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navItems, site } from "@/config/site";
import { FundingAcknowledgement } from "@/components/layout/FundingAcknowledgement";
import { NewsletterBanner } from "@/components/layout/NewsletterBanner";
import {
  Button,
  Container,
  Icon,
  Logo,
  SocialIcon,
  Text,
  Wordmark,
} from "@/components/ui";
import { projectDates } from "@/content/keyFacts";
import { cn } from "@/lib/cn";

const social = [
  {
    id: "linkedin",
    name: "linkedin",
    href: site.social.linkedin,
    labelKey: "footer.social.linkedin",
  },
  {
    id: "facebook",
    name: "facebook",
    href: site.social.facebook,
    labelKey: "footer.social.facebook",
  },
  {
    id: "instagram",
    name: "instagram",
    href: site.social.instagram,
    labelKey: "footer.social.instagram",
  },
] as const;

const footerLinkClassName =
  "min-h-hit text-text-inverse duration-fast hover:text-highlight inline-flex items-center gap-2 font-sans transition-[color] ease-out";
const columnLabelClassName =
  "text-eyebrow text-text-inverse-muted mb-3 font-sans font-medium tracking-widest uppercase";
const legalLinkClassName =
  "min-h-hit font-body text-body-sm text-text-inverse-muted hover:text-text-inverse inline-flex items-center";

export async function Footer() {
  const t = await getTranslations();
  const format = await getFormatter();
  const activeSocial = social.filter((item) => item.href !== "");
  const legal = [
    { id: "privacy", href: site.legal.privacy, labelKey: "footer.privacy" },
    { id: "cookies", href: site.legal.cookies, labelKey: "footer.cookies" },
  ] as const;
  const activeLegal = legal.filter((item) => item.href !== "");
  const yearOptions = { year: "numeric", timeZone: "UTC" } as const;

  return (
    <footer>
      <FundingAcknowledgement />
      <NewsletterBanner />
      <div className="bg-bg-footer text-text-inverse [&_a:focus-visible]:outline-focus-ring-inverse [&_button:focus-visible]:outline-focus-ring-inverse pt-section pb-viewport-blur">
        <Container width="wide" className="flex flex-col gap-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="max-w-narrow flex flex-col gap-4">
              <Logo alt={t("common.logoAlt")} className="self-start" />
              <Text tone="inverseMuted">{t("footer.tagline")}</Text>
            </div>
            <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
              {site.email !== "" || activeSocial.length > 0 ? (
                <div>
                  {site.email !== "" ? (
                    <>
                      <p className={columnLabelClassName}>
                        {t("footer.contact")}
                      </p>
                      <a
                        href={`mailto:${site.email}`}
                        className={cn(footerLinkClassName, "font-medium")}
                      >
                        <Icon icon={Mail} />
                        {site.email}
                      </a>
                    </>
                  ) : null}
                  {activeSocial.length > 0 ? (
                    <>
                      <p className={cn(columnLabelClassName, site.email !== "" && "mt-6")}>
                        {t("footer.follow")}
                      </p>
                      <ul className="flex flex-col gap-1">
                        {activeSocial.map((item) => (
                          <li key={item.id}>
                            <a
                              href={item.href}
                              rel="noopener noreferrer"
                              target="_blank"
                              className={cn(footerLinkClassName, "text-body")}
                            >
                              <SocialIcon name={item.name} />
                              {t(item.labelKey)}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>
              ) : null}
              <nav aria-label={t("common.mainNav")}>
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className={cn(footerLinkClassName, "text-body font-medium")}
                      >
                        {t(item.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <div className="border-border-footer flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center">
            <p className="font-body text-body-sm text-text-inverse-muted tabular-nums">
              {t("footer.copyright", {
                start: format.dateTime(projectDates.start, yearOptions),
                end: format.dateTime(projectDates.end, yearOptions),
              })}
            </p>
            {activeLegal.length > 0 ? (
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {activeLegal.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className={legalLinkClassName}>
                      {t(item.labelKey)}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="flex items-end gap-6">
            <Wordmark tone="inverse" className="min-w-0 flex-1" />
            <Button
              asChild
              variant="secondary"
              className="focus-visible:ring-focus-ring-inverse focus-visible:ring-offset-bg-footer shrink-0"
            >
              <a href="#top">
                {t("footer.backToTop")}
                <Icon icon={ArrowUp} />
              </a>
            </Button>
          </div>
        </Container>
      </div>
    </footer>
  );
}
