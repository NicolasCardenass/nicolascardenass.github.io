import type { ProjectStatus } from "../projects";

/**
 * All user-facing text of the site. Values are plain strings (templates use
 * `{placeholder}` syntax) so dictionaries can be passed to Client Components.
 */
export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  common: {
    skipToContent: string;
    opensInNewTab: string;
  };
  nav: {
    label: string;
    /** Follows the name in the label of the logo link, e.g. "Nicolas Cardenas, home". */
    home: string;
    about: string;
    skills: string;
    projects: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  language: {
    /** Short label of the *other* language, shown on the switcher. */
    switchLabel: string;
    /** Screen-reader text appended to the switcher, written in the other language. */
    switchDescription: string;
  };
  hero: {
    role: string;
    pitch: string;
    viewProjects: string;
    /** Accessible name of the list of projects drawn as a busbar. */
    busbarLabel: string;
  };
  about: {
    title: string;
    paragraphs: readonly string[];
    facts: readonly { label: string; value: string }[];
  };
  skills: {
    title: string;
  };
  projects: {
    title: string;
    filterLabel: string;
    all: string;
    /** Template with `{visible}` and `{total}` placeholders. */
    showing: string;
    viewRepository: string;
    /** Screen-reader text after `viewRepository`. Template with a `{title}` placeholder. */
    ofProject: string;
    status: Record<ProjectStatus, string>;
  };
  sources: {
    label: string;
    /** Screen-reader text after `label`. Template with a `{claim}` placeholder. */
    ofClaim: string;
  };
  contact: {
    title: string;
    text: string;
    sayHello: string;
  };
  footer: {
    label: string;
    /** Template with `{year}` and `{name}` placeholders. */
    rights: string;
    email: string;
    backToTop: string;
  };
  notFound: {
    title: string;
    text: string;
    backHome: string;
  };
};
