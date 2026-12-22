import { ExternalLink } from "@/components/external-link";
import { CitedText, SourceNote } from "@/components/source";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { repoUrl, tagLabel, type Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  labels: Dictionary["projects"];
  sourceLabels: Dictionary["sources"];
  newTabHint: string;
};

/** Row of the project list. The busbar links to it by the project's slug. */
export function ProjectCard({
  project,
  locale,
  labels,
  sourceLabels,
  newTabHint,
}: ProjectCardProps) {
  return (
    <article
      id={project.slug}
      data-project={project.slug}
      className="border-line target:border-accent grid scroll-mt-4 gap-x-8 gap-y-3 border-t py-6 target:border-t-3 md:grid-cols-[13rem_minmax(0,1fr)] md:py-8 lg:grid-cols-[17rem_minmax(0,1fr)_12.5rem] lg:gap-x-12"
    >
      <div>
        <h3 className="title text-xl">{project.title}</h3>
        <p data-status={project.status} className="text-muted mt-2 flex items-center gap-2 text-sm">
          <span className="breaker breaker-sm" />
          {labels.status[project.status]}
        </p>
      </div>
      <div className="max-w-short grid content-start gap-3">
        <p>
          <CitedText
            text={project.description[locale]}
            sources={project.source ? [project.source] : []}
            locale={locale}
          />
        </p>
        {project.source && (
          <SourceNote
            source={project.source}
            locale={locale}
            labels={sourceLabels}
            newTabHint={newTabHint}
          />
        )}
      </div>
      <div className="text-sm md:col-start-2 lg:col-start-auto">
        <p className="text-muted">{project.tags.map((tag) => tagLabel(tag, locale)).join(", ")}</p>
        <ExternalLink
          href={repoUrl(project)}
          newTabHint={newTabHint}
          className="text-accent font-strong mt-2 inline-block py-1 text-base underline"
        >
          {labels.viewRepository}{" "}
          <span className="sr-only">{format(labels.ofProject, { title: project.title })}</span>
        </ExternalLink>
      </div>
    </article>
  );
}
