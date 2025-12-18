export enum OptimizationTarget {
  CHATGPT = 'Conversational (ChatGPT)',
  MIDJOURNEY = 'Image Generation (Midjourney)',
  CODING = 'Coding (Copilot/Cursor)'
}

export interface OptimizationResult {
  original: string;
  optimized: string;
  explanation: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}