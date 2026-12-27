export interface GuideSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideLink {
  path: string;
  label: string;
}

export interface LocalizedGuideMeta {
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  toolLabel: string;
  secondaryLinks?: GuideLink[];
  keywords?: string[];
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
  hi?: LocalizedGuideMeta;
  mr?: LocalizedGuideMeta;
}

export interface GuideEntry extends GuideMeta {
  sections: GuideSection[];
}

export interface GuideTextSegment {
  text: string;
  href?: string;
}
