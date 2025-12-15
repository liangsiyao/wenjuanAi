export interface Question {
  id: string;
  type: 'text' | 'choice';
  title: string;
  options?: string[];
}

export interface Questionnaire {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: number;
  status: 'draft' | 'published';
}
