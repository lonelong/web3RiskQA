// 类型定义
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export type Mode = 'defi' | 'security' | 'trading';

export interface Risk {
  level: RiskLevel;
  score: number;
  reasons: string[];
}

export interface CodeSnippet {
  language: string;
  code: string;
  description: string;
}

export interface StructuredAnswer {
  answer_markdown: string;
  risk: Risk;
  key_points: string[];
  checklist: string[];
  snippets: CodeSnippet[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  structured?: StructuredAnswer;
  timestamp: number;
}

export interface ChatHistory {
  id: string;
  mode: Mode;
  messages: Message[];
  createdAt: number;
}
