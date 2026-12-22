import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

type BusbarProps = {
  projects: readonly Project[];
  label: string;
  statusLabels: Dictionary["projects"]["status"];
};

/**
 * Single-line diagram of the projects. Everything the drawing says is also text: it is a list of
 * links, each with the name of the project and its status.
 */
export function Busbar({ projects, label, statusLabels }: BusbarProps) {
  return (
    <>
      <div className="bus" />
      <ul
        aria-label={label}
        className="feeders"
        style={{ "--feeders": projects.length } as CSSProperties}
      >
        {projects.map(({ slug, title, status }) => (
          <li key={slug}>
            <a href={`#${slug}`} className="feeder" data-project={slug} data-status={status}>
              <span className="wire block" />
              <span className="breaker block" />
              <span className="wire wire-out block" />
              <span className="feeder-label">
                <span className="feeder-name font-strong block">{title}</span>{" "}
                <span className="text-muted text-sm">{statusLabels[status]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
