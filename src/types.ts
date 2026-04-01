export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface AccountingConcept {
  id: string;
  title: string;
  description: string;
  formula?: string;
  example?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Exercise {
  id: string;
  title: string;
  content: string;
  solution: string;
  category: string;
  difficulty?: 'Dễ' | 'Trung bình' | 'Khó';
  type?: 'Thường xuyên' | 'Cuối kỳ';
}

export interface PracticeQuestion {
  id: string;
  title: string;
  problem: string;
  correctAnswer: string;
  unit: string;
  explanation: string;
  category: string;
}
