import { getTranslations } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Container, DisplayHeading, Eyebrow, Text } from "@/components/ui";
import { peopleActors } from "@/content/people";
import { cn } from "@/lib/cn";
import { PeopleActorLabel } from "./PeopleActorLabel";

const rollClassName =
  "transition-transform duration-spring ease-spring motion-reduce:transition-none";

export async function People() {
  const t = await getTranslations();

  return (
    <Section id="people" labelledBy="people-title">
      <Container width="wide">
        <Reveal className="max-w-narrow">
          <Eyebrow>{t("people.eyebrow")}</Eyebrow>
          <DisplayHeading as="h2" id="people-title" size="md" className="mt-4">
            {t("people.title")}
          </DisplayHeading>
          <Text tone="muted" className="mt-5">
            {t("people.intro")}
          </Text>
        </Reveal>
        <ul className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {peopleActors.map((actor) => (
            <li key={actor.id} className="group border-border border-t pt-5">
              <div className="relative overflow-hidden">
                <PeopleActorLabel
                  icon={actor.icon}
                  label={t(actor.labelKey)}
                  className={cn(
                    rollClassName,
                    "group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0",
                  )}
                />
                <PeopleActorLabel
                  aria-hidden
                  icon={actor.icon}
                  label={t(actor.labelKey)}
                  className={cn(
                    rollClassName,
                    "absolute inset-0 translate-y-full group-hover:translate-y-0 motion-reduce:hidden",
                  )}
                />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
