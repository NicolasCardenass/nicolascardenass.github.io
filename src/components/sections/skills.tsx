import { Pairs } from "@/components/pairs";
import { Section } from "@/components/section";
import type { Dictionary, Locale } from "@/lib/i18n";
import { skillGroups } from "@/lib/skills";

type SkillsProps = { dict: Dictionary; locale: Locale };

export function Skills({ dict, locale }: SkillsProps) {
  return (
    <Section id="skills" title={dict.skills.title}>
      <Pairs
        variant="strong"
        items={skillGroups.map((group) => ({
          label: group.title[locale],
          value: group.skills.join(", "),
        }))}
      />
    </Section>
  );
}
