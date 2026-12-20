export type FunderTier = "european" | "national";

export const funders = [
  {
    id: "agroecology",
    tier: "european",
    href: "https://www.agroecologypartnership.eu/",
    altKey: "footer.funders.agroecology",
    src: "/images/funding/agroecology-partnership.png",
    width: 1060,
    height: 594,
  },
  {
    id: "eu",
    tier: "european",
    href: "https://european-union.europa.eu/",
    altKey: "footer.funders.eu",
    src: "/images/funding/eu-funded-en.png",
    width: 1920,
    height: 428,
  },
  {
    id: "aei",
    tier: "national",
    href: "https://www.aei.gob.es/",
    altKey: "footer.funders.aei",
    src: "/images/funding/aei.png",
    width: 550,
    height: 240,
  },
  {
    id: "anr",
    tier: "national",
    href: "https://anr.fr/en/",
    altKey: "footer.funders.anr",
    src: "/images/funding/anr.png",
    width: 680,
    height: 240,
  },
  {
    id: "rcn",
    tier: "national",
    href: "https://www.forskningsradet.no/en/",
    altKey: "footer.funders.rcn",
    src: "/images/funding/rcn-funded-by.png",
    width: 973,
    height: 240,
  },
  {
    id: "fct",
    tier: "national",
    href: "https://www.fct.pt/en/",
    altKey: "footer.funders.fct",
    src: "/images/funding/fct.png",
    width: 757,
    height: 240,
  },
  {
    id: "uefiscdi",
    tier: "national",
    href: "https://uefiscdi.gov.ro/",
    altKey: "footer.funders.uefiscdi",
    src: "/images/funding/uefiscdi.png",
    width: 435,
    height: 240,
  },
  {
    id: "sas",
    tier: "national",
    href: "https://www.sav.sk/?lang=en",
    altKey: "footer.funders.sas",
    src: "/images/funding/sas.png",
    width: 239,
    height: 240,
  },
] as const satisfies readonly {
  id: string;
  tier: FunderTier;
  href: string;
  altKey: `footer.funders.${string}`;
  src: string;
  width: number;
  height: number;
}[];
