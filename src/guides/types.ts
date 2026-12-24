export interface GuideSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideLink {
  path: string;
  label: string;
}

export interface GuideMeta {
  slug: string;
  path: `/guides/${string}`;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  toolPath: string;
  toolLabel: string;
  secondaryLinks?: GuideLink[];
  datePublished?: string;
  dateModified?: string;
}

export interface GuideEntry extends GuideMeta {
  sections: GuideSection[];
}

export interface GuideTextSegment {
  text: string;
  href?: string;
}
