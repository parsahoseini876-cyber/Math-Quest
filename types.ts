export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN',
  GUEST = 'GUEST'
}

export type Subject = 'Math' | 'Physics';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: number; // For students
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  imageQuery?: string; // Short description for the related image
}

export interface Quiz {
  id: string;
  week: number;
  grade: number;
  topic: string;
  subject: Subject;
  questions: Question[];
  totalPoints: number;
}

export interface StudentProgress {
  quizId: string;
  score: number;
  maxScore: number;
  completedAt: string; // ISO Date
  topic: string;
}

export interface WeeklyStats {
  week: number;
  avgScore: number;
  participationRate: number;
  topic: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
}