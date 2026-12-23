export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface LocalizedToolGuideText {
  steps: [string, string, string];
  privacyLines: [string, string];
  faqs: [ToolFaqItem, ToolFaqItem, ToolFaqItem];
}

export interface ToolGuideContent extends LocalizedToolGuideText {
  hi?: LocalizedToolGuideText;
  mr?: LocalizedToolGuideText;
}
