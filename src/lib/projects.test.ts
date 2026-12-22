import { describe, expect, it } from "vitest";
import { locales } from "./i18n/config";
import { en } from "./i18n/en";
import { pt } from "./i18n/pt";
import {
  aboutSources,
  collectFilters,
  feederProjects,
  filterByTag,
  portfolioSlug,
  projects,
  repoUrl,
  sourceUrl,
  tagLabel,
  type Project,
} from "./projects";

const sample: Project[] = [
  {
    slug: "a",
    title: "A",
    description: { en: "", pt: "" },
    tags: ["Web", "AI"],
    status: "planned",
  },
  {
    slug: "b",
    title: "B",
    description: { en: "", pt: "" },
    tags: ["AI", "Python"],
    status: "in-progress",
  },
  {
    slug: "c",
    title: "C",
    description: { en: "", pt: "" },
    tags: ["Python", "AI", "CLI"],
    status: "completed",
  },
];

describe("collectFilters", () => {
  it("offers only the filter tags that some project uses", () => {
    expect(collectFilters(sample)).toEqual(["AI"]);
    expect(collectFilters([])).toEqual([]);
  });

  it("offers the three areas of the site, in order", () => {
    expect(collectFilters(projects)).toEqual(["AI", "Full-stack", "Engineering"]);
  });
});

describe("tagLabel", () => {
  it("translates a tag, or returns it as is when it is the same in every language", () => {
    expect(tagLabel("Engineering", "pt")).toBe("Engenharia");
    expect(tagLabel("Engineering", "en")).toBe("Engineering");
    expect(tagLabel("Python", "pt")).toBe("Python");
  });
});

describe("feederProjects", () => {
  it("leaves out the portfolio, which is the busbar, and keeps the order", () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toContain(portfolioSlug);
    expect(feederProjects(projects).map((p) => p.slug)).toEqual(
      slugs.filter((slug) => slug !== portfolioSlug),
    );
  });
});

describe("filterByTag", () => {
  it("returns every project when no tag is selected", () => {
    expect(filterByTag(sample, null)).toBe(sample);
  });

  it("keeps only projects with the selected tag", () => {
    expect(filterByTag(sample, "Python").map((p) => p.slug)).toEqual(["b", "c"]);
  });

  it("returns an empty list for an unknown tag", () => {
    expect(filterByTag(sample, "Rust")).toEqual([]);
  });
});

describe("project data", () => {
  it("uses unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("builds repository URLs from the GitHub profile", () => {
    expect(repoUrl({ slug: "docs-rag" })).toBe("https://github.com/NicolasCardenass/docs-rag");
  });
});

describe("sources", () => {
  const cited = projects.flatMap(({ source }) => (source ? [source] : []));
  const all = [...cited, ...aboutSources].map((source) => ({
    ...source,
    name: `${source.repo}/${source.path}`,
  }));

  it("cites one file of its own repository for each completed project, and none for the others", () => {
    for (const { slug, status, source } of projects) {
      expect(source?.repo, slug).toBe(status === "completed" ? slug : undefined);
    }
  });

  it.each(all)("$name has the expected shape", ({ repo, path, excerpt }) => {
    expect(projects.map(({ slug }) => slug)).toContain(repo);
    // Relative path of a file, with nothing that would need escaping in a URL.
    expect(path).toMatch(/^[\w.-]+(\/[\w.-]+)*\.[a-z]+$/);
    expect(path).not.toContain("..");
    expect(sourceUrl({ repo, path })).toBe(
      `https://github.com/NicolasCardenass/${repo}/blob/main/${path}`,
    );
    expect(excerpt.split("\n").length).toBeLessThanOrEqual(2);
    for (const line of excerpt.split("\n")) expect(line).toMatch(/^\S.{4,58}\S$/);
  });

  it("marks words that are really in the text, in every language", () => {
    const about = { en: en.about.paragraphs.join(" "), pt: pt.about.paragraphs.join(" ") };
    for (const locale of locales) {
      for (const { description, source } of projects) {
        if (source) expect(description[locale]).toContain(source.claim[locale]);
      }
      for (const { claim } of aboutSources) expect(about[locale]).toContain(claim[locale]);
    }
  });
});
