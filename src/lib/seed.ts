// Seed data for initial application state
// This file provides sample users, quizzes, and submissions

import type { User, Quiz, Submission } from "../types";

// Sample users - 3 students and 2 teachers
export const users: User[] = [
  {
    id: "usr_student1",
    name: "John Doe",
    role: "STUDENT",
    email: "john.doe@example.com",
    studentId: "S12345",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "usr_student2",
    name: "Jane Smith",
    role: "STUDENT",
    email: "jane.smith@example.com",
    studentId: "S12346",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "usr_student3",
    name: "Bob Johnson",
    role: "STUDENT",
    email: "bob.johnson@example.com",
    studentId: "S12347",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "usr_teacher1",
    name: "Dr. Sarah Brown",
    role: "TEACHER",
    email: "sarah.brown@example.com",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "usr_teacher2",
    name: "Prof. Michael Chen",
    role: "TEACHER",
    email: "michael.chen@example.com",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
];

// Sample quizzes - 2 quizzes with different question types
export const quizzes: Quiz[] = [
  {
    id: "qz_react_hooks",
    title: "React Hooks Fundamentals",
    description:
      "Test your understanding of React Hooks including useState, useEffect, and custom hooks.",
    teacherId: "usr_teacher1",
    startAt: "2024-01-15T00:00:00.000Z",
    endAt: "2024-12-31T23:59:59.000Z", // Far future date to keep it active
    durationMinutes: 30,
    published: true,
    createdAt: "2024-01-10T10:00:00.000Z",
    updatedAt: "2024-01-10T10:00:00.000Z",
    questions: [
      {
        id: "q1",
        text: "Which React Hook is used to manage state in functional components?",
        type: "MCQ",
        options: ["useContext", "useState", "useEffect", "useReducer"],
        correctOptionIndex: 1,
        points: 2,
        order: 1,
      },
      {
        id: "q2",
        text: "The useEffect Hook runs after every render by default.",
        type: "TF",
        correctAnswer: "true",
        points: 1,
        order: 2,
      },
      {
        id: "q3",
        text: "What is the purpose of the dependency array in useEffect?",
        type: "MCQ",
        options: [
          "To pass props to the component",
          "To control when the effect runs",
          "To store component state",
          "To define component lifecycle",
        ],
        correctOptionIndex: 1,
        points: 2,
        order: 3,
      },
      {
        id: "q4",
        text: 'Custom hooks must start with the word "use".',
        type: "TF",
        correctAnswer: "true",
        points: 1,
        order: 4,
      },
      {
        id: "q5",
        text: "Explain the difference between useState and useReducer. When would you choose one over the other?",
        type: "SHORT",
        points: 4,
        order: 5,
      },
    ],
  },
  {
    id: "qz_javascript_basics",
    title: "JavaScript ES6+ Features",
    description:
      "Assessment covering modern JavaScript features including arrow functions, destructuring, and promises.",
    teacherId: "usr_teacher2",
    startAt: "2024-01-12T00:00:00.000Z",
    endAt: "2024-12-31T23:59:59.000Z",
    durationMinutes: 45,
    published: true,
    createdAt: "2024-01-08T14:00:00.000Z",
    updatedAt: "2024-01-08T14:00:00.000Z",
    questions: [
      {
        id: "q6",
        text: "Which of the following correctly uses arrow function syntax?",
        type: "MCQ",
        options: [
          "function() => { return x; }",
          "() => { return x; }",
          "=> { return x; }",
          "() -> { return x; }",
        ],
        correctOptionIndex: 1,
        points: 2,
        order: 1,
      },
      {
        id: "q7",
        text: "const variables can be reassigned.",
        type: "TF",
        correctAnswer: "false",
        points: 1,
        order: 2,
      },
      {
        id: "q8",
        text: "What does the spread operator (...) do?",
        type: "MCQ",
        options: [
          "Creates a new variable",
          "Deletes array elements",
          "Expands iterables into individual elements",
          "Imports modules",
        ],
        correctOptionIndex: 2,
        points: 2,
        order: 3,
      },
      {
        id: "q9",
        text: "Promises are used for handling asynchronous operations.",
        type: "TF",
        correctAnswer: "true",
        points: 1,
        order: 4,
      },
      {
        id: "q10",
        text: "What is the difference between map() and forEach() in JavaScript arrays?",
        type: "SHORT",
        points: 3,
        order: 5,
      },
      {
        id: "q11",
        text: "Explain destructuring in JavaScript and provide an example of object destructuring.",
        type: "SHORT",
        points: 4,
        order: 6,
      },
    ],
  },
];

// Sample submissions - one completed submission with mixed grading
export const submissions: Submission[] = [
  {
    id: "sub_sample1",
    quizId: "qz_javascript_basics",
    studentId: "usr_student1",
    answers: [
      { questionId: "q6", answer: "1" }, // Correct
      { questionId: "q7", answer: "false" }, // Correct
      { questionId: "q8", answer: "2" }, // Correct
      { questionId: "q9", answer: "true" }, // Correct
      {
        questionId: "q10",
        answer:
          "map() returns a new array with transformed elements, while forEach() just iterates without returning anything.",
      },
      {
        questionId: "q11",
        answer:
          "Destructuring extracts values from objects or arrays. Example: const { name, age } = person;",
      },
    ],
    autoScore: 6, // All MCQ and TF correct
    manualScore: 6, // Teacher gave 3/3 and 3/4 for short answers
    finalScore: 12,
    maxScore: 13,
    submittedAt: "2024-01-15T10:30:00.000Z",
    gradedAt: "2024-01-16T09:00:00.000Z",
    gradedBy: "usr_teacher2",
  },
];

export const seedData = {
  users,
  quizzes,
  submissions,
};
