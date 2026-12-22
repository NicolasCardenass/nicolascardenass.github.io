import { Fragment } from "react";
import { ExternalLink } from "@/components/external-link";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { sourceUrl, type Source } from "@/lib/projects";

type CitedTextProps = {
  text: string;
  sources: readonly Source[];
  locale: Locale;
};

/** Text with the words that have a source in the strong weight. */
export function CitedText({ text, sources, locale }: CitedTextProps) {
  const claims = sources.map(({ claim }) => claim[locale]).filter((claim) => text.includes(claim));
  if (claims.length === 0) return text;

  // A capturing group keeps the claims in the result of the split.
  const escaped = claims.map((claim) => claim.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, index) =>
    claims.includes(part) ? (
      <strong key={index} className="font-strong">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

type SourceNoteProps = {
  source: Source;
  locale: Locale;
  labels: Dictionary["sources"];
  newTabHint: string;
  /** Shows the repository before the path, for text that is not about a single project. */
  showRepo?: boolean;
};

/** The file behind a claim: a short branch in the color of the project, leading to its path. */
export function SourceNote({ source, locale, labels, newTabHint, showRepo }: SourceNoteProps) {
  const path = showRepo ? `${source.repo}/${source.path}` : source.path;

  return (
    <div data-project={source.repo} className="flex gap-3 text-sm">
      <span className="bg-accent mt-[0.65em] h-[3px] w-6 flex-none" />
      <div className="min-w-0">
        <p>
          <span className="text-muted mr-1">
            {labels.label}{" "}
            <span className="sr-only">
              {format(labels.ofClaim, { claim: source.claim[locale] })}
            </span>
          </span>{" "}
          <ExternalLink
            href={sourceUrl(source)}
            newTabHint={newTabHint}
            className="text-accent font-mono underline"
          >
            {path.split("/").map((part, index) => (
              <Fragment key={index}>
                {index > 0 && (
                  <>
                    /<wbr />
                  </>
                )}
                {part}
              </Fragment>
            ))}
          </ExternalLink>
        </p>
        <code className="text-muted block font-mono wrap-anywhere whitespace-pre-line">
          {source.excerpt}
        </code>
      </div>
    </div>
  );
}
