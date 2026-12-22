import { Pairs } from "@/components/pairs";
import { Section } from "@/components/section";
import type { Dictionary } from "@/lib/i18n";

type AboutProps = { dict: Dictionary };

export function About({ dict }: AboutProps) {
  const { about } = dict;

  return (
    <Section id="about" title={about.title}>
      <div className="max-w-text grid gap-4">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Pairs items={about.facts} className="mt-8 max-w-[46rem]" />
    </Section>
  );
}
