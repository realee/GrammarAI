
export enum ViewState {
  LIBRARY = 'LIBRARY',
  TUTOR = 'TUTOR',
  ROADMAP = 'ROADMAP'
}

export type Language = 'zh' | 'en';

export interface GrammarSection {
  id: string;
  title: string;
  titleEn: string;
  subsections: GrammarSubsection[];
}

export interface GrammarSubsection {
  title: string;
  content: string | string[];
  tags?: string[]; // e.g., 'High Frequency', 'Gaokao', 'Writing'
  difficulty?: 1 | 2 | 3; // 1: Basic, 2: Intermediate, 3: Advanced
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface LearningPlan {
  markdown: string;
}

export interface Translation {
  [key: string]: {
    zh: string;
    en: string;
  }
}
