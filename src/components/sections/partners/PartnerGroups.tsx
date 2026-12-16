import { Eyebrow } from "@/components/ui";
import { PartnerTile } from "./PartnerTile";

type PartnerGroupItem = {
  id: string;
  name: string;
  href: string;
  logos: readonly {
    src: string;
    width: number;
    height: number;
  }[];
};

type PartnerGroupBlock = {
  id: string;
  heading: string;
  partners: PartnerGroupItem[];
};

type PartnerGroupsProps = {
  groups: PartnerGroupBlock[];
};

export function PartnerGroups({ groups }: PartnerGroupsProps) {
  return (
    <div className="flex flex-col gap-12">
      {groups.map((group) => (
        <div key={group.id}>
          <Eyebrow>{group.heading}</Eyebrow>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {group.partners.map((partner) => (
              <li
                key={partner.id}
                className={partner.logos.length > 1 ? "col-span-2" : undefined}
              >
                <PartnerTile
                  name={partner.name}
                  href={partner.href}
                  logos={partner.logos}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
