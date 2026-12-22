import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section";
import type { Dictionary, Locale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

type ProjectsProps = { dict: Dictionary; locale: Locale };

export function Projects({ dict, locale }: ProjectsProps) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="page section">
      <ProjectGrid
        heading={<SectionHeading id="projects-heading">{dict.projects.title}</SectionHeading>}
        projects={projects}
        locale={locale}
        labels={dict.projects}
        sourceLabels={dict.sources}
        newTabHint={dict.common.opensInNewTab}
      />
    </section>
  );
}
