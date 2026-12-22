export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolGuideContent {
  steps: [string, string, string];
  privacyLines: [string, string];
  faqs: [ToolFaqItem, ToolFaqItem, ToolFaqItem];
}
