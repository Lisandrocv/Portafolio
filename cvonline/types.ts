
export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  tags: string[];
}

export interface Skill {
  name: string;
  category: 'Data' | 'Automation' | 'Dev' | 'Management';
  level: number; // 1 to 100
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}
