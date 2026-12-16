import { getTranslations } from "next-intl/server";
import { navItems } from "@/config/site";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { LogoLink } from "@/components/layout/LogoLink";
import { MobileNav } from "@/components/layout/MobileNav";
import { Nav } from "@/components/layout/Nav";
import { Container, Logo } from "@/components/ui";

export async function Header() {
  const t = await getTranslations();

  const mobileItems = navItems.map((item) => ({
    id: item.id,
    href: item.href,
    label: t(item.labelKey),
  }));

  return (
    <HeaderShell>
      <Container
        width="wide"
        className="h-header flex items-center justify-between gap-4"
      >
        <LogoLink className="min-h-hit text-brand duration-slow group-data-[surface=clear]/header:text-text-on-media inline-flex items-center rounded-sm transition-[color] ease-out">
          <Logo alt="" decorative className="h-8 w-auto" />
          <span className="sr-only">{t("common.logoAlt")}</span>
        </LogoLink>
        <nav aria-label={t("common.mainNav")} className="hidden lg:block">
          <Nav />
        </nav>
        <MobileNav
          items={mobileItems}
          openLabel={t("common.openMenu")}
          closeLabel={t("common.closeMenu")}
          navLabel={t("common.mainNav")}
        />
      </Container>
    </HeaderShell>
  );
}
