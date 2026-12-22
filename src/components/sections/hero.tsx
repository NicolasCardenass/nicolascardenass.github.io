import { Busbar } from "@/components/busbar";
import { ExternalLink } from "@/components/external-link";
import type { Dictionary } from "@/lib/i18n";
import { feederProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type HeroProps = { dict: Dictionary };

export function Hero({ dict }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="page">
      <div className="grid gap-6 pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-8 md:pt-12">
        <div>
          <p className="font-strong">{dict.hero.role}</p>
          <p className="max-w-short mt-2 text-lg">{dict.hero.pitch}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-fill">
            {dict.hero.viewProjects}
          </a>
          <ExternalLink
            href={site.githubUrl}
            newTabHint={dict.common.opensInNewTab}
            className="btn"
          >
            GitHub
          </ExternalLink>
        </div>
      </div>

      <div className="name-wrap mt-12 md:mt-18">
        <h1 id="hero-heading" className="name">
          {site.name}
        </h1>
      </div>
      <Busbar
        projects={feederProjects(projects)}
        label={dict.hero.busbarLabel}
        statusLabels={dict.projects.status}
      />
    </section>
  );
}
