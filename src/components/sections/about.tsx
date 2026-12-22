import { Pairs } from "@/components/pairs";
import { Section } from "@/components/section";
import { CitedText, SourceNote } from "@/components/source";
import type { Dictionary, Locale } from "@/lib/i18n";
import { aboutSources } from "@/lib/projects";

type AboutProps = { dict: Dictionary; locale: Locale };

export function About({ dict, locale }: AboutProps) {
  const { about } = dict;

  return (
    <Section id="about" title={about.title}>
      <div className="max-w-text grid gap-4">
        {about.paragraphs.map((paragraph) => {
          const sources = aboutSources.filter(({ claim }) => paragraph.includes(claim[locale]));
          return (
            <div key={paragraph} className="grid gap-3">
              <p>
                <CitedText text={paragraph} sources={sources} locale={locale} />
              </p>
              {sources.map((source) => (
                <SourceNote
                  key={source.path}
                  source={source}
                  locale={locale}
                  labels={dict.sources}
                  newTabHint={dict.common.opensInNewTab}
                  showRepo
                />
              ))}
            </div>
          );
        })}
      </div>
      <Pairs items={about.facts} className="mt-8 max-w-[46rem]" />
    </Section>
  );
}
