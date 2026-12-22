"use client";

import { useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { ProjectCard } from "@/components/project-card";
import { format, type Dictionary, type Locale } from "@/lib/i18n";
import { collectFilters, filterByTag, tagLabel, type Project } from "@/lib/projects";

type ProjectGridProps = {
  /** Section heading, shown on the same line as the filters. */
  heading?: ReactNode;
  projects: readonly Project[];
  locale: Locale;
  labels: Dictionary["projects"];
  sourceLabels: Dictionary["sources"];
  newTabHint: string;
};

export function ProjectGrid({
  heading,
  projects,
  locale,
  labels,
  sourceLabels,
  newTabHint,
}: ProjectGridProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const visible = filterByTag(projects, activeTag);

  // A link to a project (from the busbar) must work even when the filter hides that project:
  // clear the filter before the browser follows the link and looks for the row.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const target = link?.getAttribute("href");
      if (projects.some(({ slug }) => target === `#${slug}`)) flushSync(() => setActiveTag(null));
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [projects]);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4">
        {heading}
        <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-x-6">
          <FilterButton active={activeTag === null} onClick={() => setActiveTag(null)}>
            {labels.all}
          </FilterButton>
          {collectFilters(projects).map((tag) => (
            <FilterButton
              key={tag}
              active={activeTag === tag}
              onClick={() => setActiveTag((current) => (current === tag ? null : tag))}
            >
              {tagLabel(tag, locale)}
            </FilterButton>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {format(labels.showing, { visible: visible.length, total: projects.length })}
      </p>

      <ul className="border-line mt-6 border-b">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard
              project={project}
              locale={locale}
              labels={labels}
              sourceLabels={sourceLabels}
              newTabHint={newTabHint}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

type FilterButtonProps = {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
};

function FilterButton({ active, onClick, children }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="text-muted hover:text-ink aria-pressed:border-ink aria-pressed:text-ink aria-pressed:font-strong min-h-11 border-b-3 border-transparent"
    >
      {children}
    </button>
  );
}
