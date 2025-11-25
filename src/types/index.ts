// Type definitions for the Mini Classroom Quiz System

export type UserRole = "STUDENT" | "TEACHER";

export type QuestionType = "MCQ" | "TF" | "SHORT";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  phone?: string;
  studentId?: string; // Only for students
  createdAt: string;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[]; // For MCQ questions
  correctOptionIndex?: number; // For MCQ (0-based index)
  correctAnswer?: string; // For TF: "true" or "false"
  points: number;
  order: number; // Display order in quiz
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  teacherId: string;
  teacherName?: string; // Denormalized for display
  startAt?: string; // ISO date string
  endAt?: string; // ISO date string
  durationMinutes: number;
  published: boolean;
  questions: Question[];
  totalPoints?: number; // Calculated field
  createdAt: string;
  updatedAt: string;
}

export interface Answer {
  questionId: string;
  answer: string; // For MCQ: option index as string, for TF: "true"/"false", for SHORT: text
}

export interface Submission {
  id: string;
  quizId: string;
  quizTitle?: string; // Denormalized for display
  studentId: string;
  studentName?: string; // Denormalized for display
  answers: Answer[];
  autoScore: number; // Points from auto-graded questions (MCQ, TF)
  manualScore?: number; // Points from manually graded questions (SHORT)
  finalScore?: number; // autoScore + manualScore
  maxScore: number; // Total possible points
  submittedAt: string;
  gradedAt?: string;
  gradedBy?: string; // Teacher ID who graded
}

export interface QuizAttempt {
  quizId: string;
  startedAt: string;
  timeRemaining: number; // In seconds
}

// For grading interface
export interface SubmissionDetail extends Submission {
  questions: Question[];
  answers: AnswerDetail[];
}

export interface AnswerDetail extends Answer {
  question: Question;
  isCorrect?: boolean; // For auto-graded questions
  pointsAwarded: number;
  maxPoints: number;
  feedback?: string; // Teacher feedback for manual grading
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// For toast notifications
export type ToastType = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number; // In milliseconds
}
