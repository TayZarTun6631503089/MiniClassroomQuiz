// Mock API wrapper around localStorage
// Simulates backend API with delays and console logging

import type { User, Quiz, Submission, Answer, Question } from "../types";
import { generateId, calculateTotalPoints } from "../utils/helpers";
import { seedData } from "./seed";

// localStorage keys
const STORAGE_KEYS = {
  USERS: "mcqs_users",
  QUIZZES: "mcqs_quizzes",
  SUBMISSIONS: "mcqs_submissions",
  CURRENT_USER: "mcqs_currentUser",
  SEEDED: "mcqs_seeded",
};

/**
 * Simulate network delay
 */
function delay(ms: number = Math.random() * 600 + 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Log API calls to console to simulate backend requests
 */
function logApi(method: string, endpoint: string, data?: any) {
  const timestamp = new Date().toISOString();
  console.log(
    `%c[Mock API] ${method} ${endpoint}`,
    "color: #3b82f6; font-weight: bold",
    timestamp,
    data || ""
  );
}

/**
 * Initialize localStorage with seed data if not already seeded
 */
export function initializeData(): void {
  const isSeeded = localStorage.getItem(STORAGE_KEYS.SEEDED);

  if (!isSeeded) {
    console.log(
      "%c[Mock API] Seeding initial data...",
      "color: #10b981; font-weight: bold"
    );
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(seedData.users));
    localStorage.setItem(
      STORAGE_KEYS.QUIZZES,
      JSON.stringify(seedData.quizzes)
    );
    localStorage.setItem(
      STORAGE_KEYS.SUBMISSIONS,
      JSON.stringify(seedData.submissions)
    );
    localStorage.setItem(STORAGE_KEYS.SEEDED, "true");
    console.log(
      "%c[Mock API] Seed data loaded successfully",
      "color: #10b981; font-weight: bold"
    );
  }
}

// ============= USER OPERATIONS =============

/**
 * Get all users
 */
export async function getUsers(): Promise<User[]> {
  logApi("GET", "/users");
  await delay();

  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

/**
 * Get user by ID
 */
export async function getUser(userId: string): Promise<User | null> {
  logApi("GET", `/users/${userId}`);
  await delay();

  const users = await getUsers();
  return users.find((u) => u.id === userId) || null;
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string): Promise<User | null> {
  logApi("GET", `/users?email=${email}`);
  await delay();

  const users = await getUsers();
  return users.find((u) => u.email === email) || null;
}

/**
 * Create a new user
 */
export async function createUser(
  userData: Omit<User, "id" | "createdAt">
): Promise<User> {
  logApi("POST", "/users", userData);
  await delay();

  const users = await getUsers();

  // Check if email already exists
  if (users.some((u) => u.email === userData.email)) {
    throw new Error("Email already exists");
  }

  // Check if student ID already exists (for students)
  if (
    userData.role === "STUDENT" &&
    userData.studentId &&
    users.some((u) => u.studentId === userData.studentId)
  ) {
    throw new Error("Student ID already exists");
  }

  const newUser: User = {
    ...userData,
    id: generateId("user"),
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

  logApi("POST", "/users/created", { userId: newUser.id });
  return newUser;
}

/**
 * Get current logged-in user
 */
export function getCurrentUser(): User | null {
  const currentUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return currentUser ? JSON.parse(currentUser) : null;
}

/**
 * Set current logged-in user
 */
export async function setCurrentUser(user: User | null): Promise<void> {
  logApi("POST", "/auth/login", { userId: user?.id });
  await delay();

  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

/**
 * Logout current user
 */
export async function logout(): Promise<void> {
  logApi("POST", "/auth/logout");
  await delay();

  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

// ============= QUIZ OPERATIONS =============

/**
 * Get all quizzes
 */
export async function getQuizzes(): Promise<Quiz[]> {
  logApi("GET", "/quizzes");
  await delay();

  const quizzes = localStorage.getItem(STORAGE_KEYS.QUIZZES);
  const quizList: Quiz[] = quizzes ? JSON.parse(quizzes) : [];

  // Denormalize teacher names
  const users = await getUsers();
  return quizList.map((quiz) => ({
    ...quiz,
    teacherName: users.find((u) => u.id === quiz.teacherId)?.name,
    totalPoints: calculateTotalPoints(quiz.questions),
  }));
}

/**
 * Get quiz by ID
 */
export async function getQuiz(quizId: string): Promise<Quiz | null> {
  logApi("GET", `/quizzes/${quizId}`);
  await delay();

  const quizzes = await getQuizzes();
  return quizzes.find((q) => q.id === quizId) || null;
}

/**
 * Get quizzes by teacher ID
 */
export async function getQuizzesByTeacher(teacherId: string): Promise<Quiz[]> {
  logApi("GET", `/teachers/${teacherId}/quizzes`);
  await delay();

  const quizzes = await getQuizzes();
  return quizzes.filter((q) => q.teacherId === teacherId);
}

/**
 * Get published quizzes for students
 */
export async function getPublishedQuizzes(): Promise<Quiz[]> {
  logApi("GET", "/quizzes?published=true");
  await delay();

  const quizzes = await getQuizzes();
  return quizzes.filter((q) => q.published);
}

/**
 * Create new quiz
 */
export async function createQuiz(
  quizData: Omit<Quiz, "id" | "createdAt" | "updatedAt">
): Promise<Quiz> {
  logApi("POST", "/quizzes", quizData);
  await delay();

  const newQuiz: Quiz = {
    ...quizData,
    id: generateId("qz"),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    totalPoints: calculateTotalPoints(quizData.questions),
  };

  const quizzes = await getQuizzes();
  quizzes.push(newQuiz);
  localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzes));

  return newQuiz;
}

/**
 * Update quiz
 */
export async function updateQuiz(
  quizId: string,
  updates: Partial<Quiz>
): Promise<Quiz | null> {
  logApi("PUT", `/quizzes/${quizId}`, updates);
  await delay();

  const quizzes = await getQuizzes();
  const index = quizzes.findIndex((q) => q.id === quizId);

  if (index === -1) {
    return null;
  }

  quizzes[index] = {
    ...quizzes[index],
    ...updates,
    id: quizId,
    updatedAt: new Date().toISOString(),
    totalPoints: updates.questions
      ? calculateTotalPoints(updates.questions)
      : quizzes[index].totalPoints,
  };

  localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzes));
  return quizzes[index];
}

/**
 * Delete quiz
 */
export async function deleteQuiz(quizId: string): Promise<boolean> {
  logApi("DELETE", `/quizzes/${quizId}`);
  await delay();

  const quizzes = await getQuizzes();
  const filtered = quizzes.filter((q) => q.id !== quizId);

  if (filtered.length === quizzes.length) {
    return false; // Quiz not found
  }

  localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(filtered));

  // Also delete associated submissions
  const submissions = await getSubmissions();
  const filteredSubmissions = submissions.filter((s) => s.quizId !== quizId);
  localStorage.setItem(
    STORAGE_KEYS.SUBMISSIONS,
    JSON.stringify(filteredSubmissions)
  );

  return true;
}

// ============= SUBMISSION OPERATIONS =============

/**
 * Get all submissions
 */
export async function getSubmissions(): Promise<Submission[]> {
  logApi("GET", "/submissions");
  await delay();

  const submissions = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
  const submissionList: Submission[] = submissions
    ? JSON.parse(submissions)
    : [];

  // Denormalize student and quiz names
  const users = await getUsers();
  const quizzes = await getQuizzes();

  return submissionList.map((sub) => ({
    ...sub,
    studentName: users.find((u) => u.id === sub.studentId)?.name,
    quizTitle: quizzes.find((q) => q.id === sub.quizId)?.title,
  }));
}

/**
 * Get submissions by quiz ID
 */
export async function getSubmissionsByQuiz(
  quizId: string
): Promise<Submission[]> {
  logApi("GET", `/quizzes/${quizId}/submissions`);
  await delay();

  const submissions = await getSubmissions();
  return submissions.filter((s) => s.quizId === quizId);
}

/**
 * Get submissions by student ID
 */
export async function getSubmissionsByStudent(
  studentId: string
): Promise<Submission[]> {
  logApi("GET", `/students/${studentId}/submissions`);
  await delay();

  const submissions = await getSubmissions();
  return submissions.filter((s) => s.studentId === studentId);
}

/**
 * Get specific submission
 */
export async function getSubmission(
  quizId: string,
  studentId: string
): Promise<Submission | null> {
  logApi("GET", `/quizzes/${quizId}/submissions/${studentId}`);
  await delay();

  const submissions = await getSubmissions();
  return (
    submissions.find((s) => s.quizId === quizId && s.studentId === studentId) ||
    null
  );
}

/**
 * Auto-grade MCQ and TF questions
 */
function autoGradeAnswers(answers: Answer[], questions: Question[]): number {
  let autoScore = 0;

  for (const answer of answers) {
    const question = questions.find((q) => q.id === answer.questionId);

    if (!question) continue;

    // Only auto-grade MCQ and TF questions
    if (question.type === "MCQ") {
      if (
        question.correctOptionIndex !== undefined &&
        answer.answer === question.correctOptionIndex.toString()
      ) {
        autoScore += question.points;
      }
    } else if (question.type === "TF") {
      if (
        question.correctAnswer &&
        answer.answer.toLowerCase() === question.correctAnswer.toLowerCase()
      ) {
        autoScore += question.points;
      }
    }
  }

  return autoScore;
}

/**
 * Create new submission
 */
export async function createSubmission(
  quizId: string,
  studentId: string,
  answers: Answer[]
): Promise<Submission> {
  logApi("POST", `/quizzes/${quizId}/submissions`, {
    studentId,
    answerCount: answers.length,
  });
  await delay();

  // Check for existing submission
  const existingSubmission = await getSubmission(quizId, studentId);
  if (existingSubmission) {
    throw new Error("Submission already exists for this quiz");
  }

  // Get quiz to calculate scores
  const quiz = await getQuiz(quizId);
  if (!quiz) {
    throw new Error("Quiz not found");
  }

  // Auto-grade MCQ and TF questions
  const autoScore = autoGradeAnswers(answers, quiz.questions);

  // Calculate max score
  const maxScore = calculateTotalPoints(quiz.questions);

  // Check if there are any SHORT questions that need manual grading
  const hasShortAnswers = quiz.questions.some((q) => q.type === "SHORT");

  const newSubmission: Submission = {
    id: generateId("sub"),
    quizId,
    studentId,
    answers,
    autoScore,
    manualScore: hasShortAnswers ? undefined : 0,
    finalScore: hasShortAnswers ? undefined : autoScore,
    maxScore,
    submittedAt: new Date().toISOString(),
  };

  const submissions = await getSubmissions();
  submissions.push(newSubmission);
  localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));

  return newSubmission;
}

/**
 * Update submission with manual grading
 */
export async function updateSubmission(
  submissionId: string,
  updates: { manualScore?: number; gradedBy?: string; feedback?: string }
): Promise<Submission | null> {
  logApi("PATCH", `/submissions/${submissionId}`, updates);
  await delay();

  const submissions = await getSubmissions();
  const index = submissions.findIndex((s) => s.id === submissionId);

  if (index === -1) {
    return null;
  }

  // Calculate final score
  const manualScore =
    updates.manualScore !== undefined
      ? updates.manualScore
      : submissions[index].manualScore || 0;

  const finalScore = submissions[index].autoScore + manualScore;

  submissions[index] = {
    ...submissions[index],
    manualScore,
    finalScore,
    gradedBy: updates.gradedBy,
    gradedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
  return submissions[index];
}

/**
 * Export all data (for backup/debugging)
 */
export async function exportData(): Promise<{
  users: User[];
  quizzes: Quiz[];
  submissions: Submission[];
}> {
  logApi("GET", "/export");
  await delay();

  return {
    users: await getUsers(),
    quizzes: await getQuizzes(),
    submissions: await getSubmissions(),
  };
}

/**
 * Clear all data (for testing)
 */
export async function clearAllData(): Promise<void> {
  logApi("DELETE", "/data/clear");
  await delay();

  localStorage.removeItem(STORAGE_KEYS.USERS);
  localStorage.removeItem(STORAGE_KEYS.QUIZZES);
  localStorage.removeItem(STORAGE_KEYS.SUBMISSIONS);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  localStorage.removeItem(STORAGE_KEYS.SEEDED);

  console.log(
    "%c[Mock API] All data cleared",
    "color: #ef4444; font-weight: bold"
  );
}
