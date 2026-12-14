export type Language = "id" | "en";

export type Localized<T = string> = {
  id: T;
  en: T;
};

export interface Translations {
  nav: {
    services: string;
    solutions: string;
    work: string;
    about: string;
    store: string;
    letsTalk: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    startProject: string;
    exploreWork: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    viewStore: string;
  };
  solutions: {
    eyebrow: string;
    title: string;
  };
  process: {
    eyebrow: string;
    title: string;
  };
  work: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    prevProject: string;
    nextProject: string;
    viewProject: string;
    technologyLabel: string;
    tabListAria: string;
    statusInDevelopment: string;
    statusConceptProject: string;
    comingSoonBadge: string;
    comingSoonCategory: string;
    comingSoonTitle: string;
    comingSoonDescription: string;
    comingSoonSubtext: string;
    comingSoonCta: string;
    comingSoonTab: string;
  };
  whyRefer: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
  };
  contact: {
    title: string;
    description: string;
    cta: string;
    location: string;
  };
  footer: {
    tagline: string;
    whatWeDo: string;
    connect: string;
    store: string;
    motto: string;
  };
  projectDetail: {
    backToWork: string;
    conceptNotice: string;
    overviewEyebrow: string;
    clientLabel: string;
    typeLabel: string;
    platformLabel: string;
    statusLabel: string;
    problemEyebrow: string;
    solutionEyebrow: string;
    keyFeaturesEyebrow: string;
    keyFeaturesTitle: string;
    plannedBadge: string;
    screenshotsEyebrow: string;
    screenshotsTitle: string;
    techStackEyebrow: string;
    techStackDescription: string;
    previous: string;
    next: string;
  };
}
