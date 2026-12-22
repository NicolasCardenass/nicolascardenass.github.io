import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/i18n";
import { feederProjects, projects, type Project, type ProjectStatus } from "@/lib/projects";
import { Busbar } from "./busbar";

function renderBusbar(items: readonly Project[], locale: Locale = "en") {
  const dict = getDictionary(locale);
  return render(
    <Busbar projects={items} label={dict.hero.busbarLabel} statusLabels={dict.projects.status} />,
  );
}

function sampleProject(slug: string, status: ProjectStatus): Project {
  return { slug, title: `Project ${slug}`, description: { en: "", pt: "" }, tags: [], status };
}

describe("Busbar", () => {
  it("says in text what the drawing shows: every project and its status", () => {
    renderBusbar(
      [
        sampleProject("a", "completed"),
        sampleProject("b", "in-progress"),
        sampleProject("c", "planned"),
      ],
      "pt",
    );

    const list = screen.getByRole("list", { name: "Projetos e situação de cada um" });
    const links = within(list).getAllByRole("link");
    expect(links.map((link) => link.textContent)).toEqual([
      "Project a Concluído",
      "Project b Em andamento",
      "Project c Planejado",
    ]);
    expect(links.map((link) => link.dataset.status)).toEqual([
      "completed",
      "in-progress",
      "planned",
    ]);
  });

  it.each([6, 10])("draws one column per project, with %i projects", (count) => {
    renderBusbar(Array.from({ length: count }, (_, i) => sampleProject(`p${i}`, "planned")));

    expect(screen.getAllByRole("listitem")).toHaveLength(count);
    expect(screen.getByRole("list").style.getPropertyValue("--feeders")).toBe(String(count));
  });

  it("links every feeder of the site to the row of its project", () => {
    renderBusbar(feederProjects(projects));

    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(
      feederProjects(projects).map(({ slug }) => `#${slug}`),
    );
  });
});
