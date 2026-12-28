import type { ToolGroup, ToolRouteMeta } from '../../routeMeta';

export type HubPath = '/pdf' | '/convert' | '/image' | '/qr' | '/private' | '/utilities' | '/developer';

export const HUB_PATHS: readonly HubPath[] = [
  '/pdf',
  '/convert',
  '/image',
  '/qr',
  '/private',
  '/utilities',
  '/developer',
];

export interface LocalizedHubContent {
  heading: string;
  intro: string;
  allToolsHeading: string;
  crossLinkBefore?: string;
  crossLinkLabel?: string;
  crossLinkPath?: HubPath;
  crossLinkAfter?: string;
  secondaryCrossLinkBefore?: string;
  secondaryCrossLinkLabel?: string;
  secondaryCrossLinkPath?: HubPath;
  secondaryCrossLinkAfter?: string;
}

export interface HubToolSection {
  group: ToolGroup;
  label: string;
  tools: ToolRouteMeta[];
}
