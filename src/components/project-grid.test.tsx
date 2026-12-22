import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { getDictionary, type Locale } from "@/lib/i18n";
import { projects as siteProjects, type Project } from "@/lib/projects";
import { ProjectGrid } from "./project-grid";

const projects: Project[] = [
  {
    slug: "web-app",
    title: "Web App",
    description: { en: "A web app", pt: "Um app web" },
    tags: ["Web"],
    status: "planned",
  },
  {
    slug: "ai-tool",
    title: "AI Tool",
    description: { en: "An AI tool", pt: "Uma ferramenta de IA" },
    tags: ["AI"],
    status: "completed",
  },
];

function renderGrid(locale: Locale = "en", items: readonly Project[] = projects) {
  const dict = getDictionary(locale);
  return render(
    <ProjectGrid
      projects={items}
      locale={locale}
      labels={dict.projects}
      newTabHint={dict.common.opensInNewTab}
    />,
  );
}

function visibleTitles() {
  return screen
    .getAllByRole("article")
    .map((card) => within(card).getByRole("heading").textContent);
}

/** Labels of the filters, in order. */
function filterLabels() {
  return within(screen.getByRole("group"))
    .getAllByRole("button")
    .map((button) => button.textContent);
}

describe("ProjectGrid", () => {
  it("shows all projects by default", () => {
    renderGrid();

    expect(visibleTitles()).toEqual(["Web App", "AI Tool"]);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Showing 2 of 2 projects");
  });

  it("only offers filters that match a project", () => {
    renderGrid();

    // "Web" is a tag but not a filter, and no sample project is Full-stack or Engineering.
    expect(filterLabels()).toEqual(["All", "AI"]);
  });

  it.each([
    ["en", ["All", "AI", "Full-stack", "Engineering"]],
    ["pt", ["Todos", "IA", "Full-stack", "Engenharia"]],
  ] as const)("offers four filters for the projects of the site (%s)", (locale, labels) => {
    renderGrid(locale, siteProjects);

    expect(filterLabels()).toEqual(labels);
  });

  it("filters by area and toggles the filter off on a second click", async () => {
    const user = userEvent.setup();
    renderGrid();

    const aiButton = screen.getByRole("button", { name: "AI" });
    await user.click(aiButton);
    expect(visibleTitles()).toEqual(["AI Tool"]);
    expect(aiButton).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Showing 1 of 2 projects");

    await user.click(aiButton);
    expect(visibleTitles()).toEqual(["Web App", "AI Tool"]);
  });

  it("shows a hidden project again when a link on the page points to it", async () => {
    const user = userEvent.setup();
    renderGrid();
    render(<a href="#web-app">Web App on the busbar</a>);

    await user.click(screen.getByRole("button", { name: "AI" }));
    expect(visibleTitles()).toEqual(["AI Tool"]);

    await user.click(screen.getByRole("link", { name: "Web App on the busbar" }));
    expect(visibleTitles()).toEqual(["Web App", "AI Tool"]);
    expect(screen.getAllByRole("article")[0]).toHaveAttribute("id", "web-app");
  });

  it("links each project to its repository in a new tab", () => {
    renderGrid();

    const link = screen.getByRole("link", { name: /ai tool/i });
    expect(link).toHaveAttribute("href", "https://github.com/NicolasCardenass/ai-tool");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders labels, descriptions and statuses in Portuguese", () => {
    renderGrid("pt");

    expect(screen.getByRole("button", { name: "Todos" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Mostrando 2 de 2 projetos");
    expect(screen.getByText("Uma ferramenta de IA")).toBeInTheDocument();
    expect(screen.getByText("Concluído")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /ver repositório de ai tool\s+\(abre em uma nova aba\)/i }),
    ).toBeInTheDocument();
  });
});
