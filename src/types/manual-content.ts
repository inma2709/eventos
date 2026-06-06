export type ContentBlock =
  | { type: 'heading'; level: 2 | 3 | 4; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: 'callout';
      variant: 'remember' | 'know-more' | 'key-points' | 'intro';
      title: string;
      blocks: ContentBlock[];
    }
  | { type: 'activity'; title: string; text: string }
  | { type: 'quiz'; title: string; question: string; options?: string[]; answer?: string }
  | { type: 'image'; alt: string; description: string }
  | { type: 'quote'; text: string; attribution?: string };

export type ManualPageContent = {
  toc: { id: string; title: string }[];
  blocks: ContentBlock[];
};
