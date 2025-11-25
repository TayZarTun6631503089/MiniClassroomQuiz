# AI-Assisted Development Prompts & Outputs

## Purpose

This document contains the exact prompts used with AI assistants (ChatGPT/Claude) to generate technical specifications for the Mini Classroom Quiz System, along with the AI-generated outputs. This demonstrates how AI can accelerate the development planning phase by generating tech stack recommendations, database schemas, and API designs.

## Prompt for Technical Architecture

### Exact Prompt Used:

```
I'm building a Mini Classroom Quiz System for educational use. The system needs to support two user roles: Teachers (who create and grade quizzes) and Students (who take quizzes and view results).

Core Features Required:
- Teachers create quizzes with multiple question types (Multiple Choice, True/False, Short Answer)
- Students submit answers with time limits enforced
- Auto-grading for objective questions (MCQ, True/False)
- Manual grading for subjective questions (Short Answer)
- Quiz scheduling (start/end dates) and duration limits
- Students identify themselves via student ID
- Results viewing after grading completion

Requirements:
1. Recommend a modern tech stack for a web-based MVP that prioritizes quick development and ease of deployment
2. Design a database schema with 3-5 tables that supports all core features
3. Define 3 key REST API endpoints that would be most critical for this system

Please provide specific technology choices with brief justifications, a complete database schema with relationships, and API endpoint specifications including HTTP methods, paths, request/response formats.
```

---

## AI-Generated Output

### 1. Recommended Tech Stack

**Frontend:**

- **React 18** with **TypeScript**: Provides type safety, component reusability, and excellent developer experience. TypeScript catches errors early and improves code maintainability.
- **Vite**: Ultra-fast build tool with hot module replacement (HMR) for rapid development iterations. Significantly faster than Create React App.
- **Tailwind CSS**: Utility-first CSS framework that speeds up UI development without writing custom CSS. Highly customizable and produces small production bundles.
- **React Router**: Client-side routing for single-page application navigation between Teacher/Student views.

**Backend (Recommended for Production):**

- **Node.js** with **Express.js**: JavaScript across full stack reduces context switching. Express is lightweight and has extensive middleware ecosystem.
- **PostgreSQL**: Robust relational database with excellent support for complex queries, foreign keys, and ACID compliance needed for assessment data integrity.
- **JWT (jsonwebtoken)**: Stateless authentication suitable for web applications with clear role-based access control.

**Development & Deployment:**

- **Vercel/Netlify**: Zero-config deployment for frontend
- **Railway/Render**: Simple PostgreSQL hosting and backend deployment
- **Prisma**: Type-safe ORM that works seamlessly with TypeScript and PostgreSQL

**Justification for MVP:**  
This stack allows a single developer to build and deploy quickly using familiar technologies. TypeScript provides safety across the entire application. The combination is well-documented with strong community support.

---

### 2. Database Schema (PostgreSQL)

#### Table 1: `users`

Stores both teachers and students with role-based differentiation.

```sql
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(20),
  role VARCHAR(20) NOT NULL CHECK (role IN ('STUDENT', 'TEACHER')),
  student_id VARCHAR(50) UNIQUE,  -- Only for students
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_student_id ON users(student_id) WHERE student_id IS NOT NULL;
```

**Purpose:** Central user management with role differentiation. Student ID is separate from system ID to match real-world student identification.

---

#### Table 2: `quizzes`

Stores quiz metadata created by teachers.

```sql
CREATE TABLE quizzes (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  teacher_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_at TIMESTAMP,
  end_at TIMESTAMP,
  duration_minutes INTEGER NOT NULL DEFAULT 30,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_quizzes_teacher ON quizzes(teacher_id);
CREATE INDEX idx_quizzes_published ON quizzes(published);
CREATE INDEX idx_quizzes_dates ON quizzes(start_at, end_at) WHERE published = TRUE;
```

**Purpose:** Quiz container with scheduling and visibility controls. Teacher ownership via foreign key.

---

#### Table 3: `questions`

Stores individual questions belonging to quizzes.

```sql
CREATE TABLE questions (
  id VARCHAR(50) PRIMARY KEY,
  quiz_id VARCHAR(50) NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  question_order INTEGER NOT NULL,
  text TEXT NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('MCQ', 'TF', 'SHORT')),
  options JSONB,  -- Array of options for MCQ: ["Option A", "Option B", "Option C", "Option D"]
  correct_answer TEXT,  -- For MCQ: index (e.g., "2"), For TF: "true"/"false", For SHORT: expected answer (optional)
  points INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_questions_quiz ON questions(quiz_id);
CREATE INDEX idx_questions_order ON questions(quiz_id, question_order);
```

**Purpose:** Flexible question storage supporting multiple types. JSONB allows structured storage of MCQ options. Question order ensures consistent presentation.

---

#### Table 4: `submissions`

Stores student quiz submissions and grading results.

```sql
CREATE TABLE submissions (
  id VARCHAR(50) PRIMARY KEY,
  quiz_id VARCHAR(50) NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  student_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answers JSONB NOT NULL,  -- Array: [{"question_id": "q1", "answer": "2"}, ...]
  auto_score INTEGER DEFAULT 0,
  manual_score INTEGER DEFAULT 0,
  final_score INTEGER,
  graded_by VARCHAR(50) REFERENCES users(id),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  graded_at TIMESTAMP,
  UNIQUE(quiz_id, student_id)  -- One submission per student per quiz
);

-- Indexes
CREATE INDEX idx_submissions_quiz ON submissions(quiz_id);
CREATE INDEX idx_submissions_student ON submissions(student_id);
CREATE INDEX idx_submissions_graded ON submissions(graded_at);
```

**Purpose:** Tracks all submissions with grading workflow. JSONB stores flexible answer format. Unique constraint prevents duplicate submissions.

---

#### Table 5: `audit_logs` (Optional but Recommended)

Tracks important system events for security and debugging.

```sql
CREATE TABLE audit_logs (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(50) REFERENCES users(id),
  action VARCHAR(100) NOT NULL,  -- e.g., "QUIZ_CREATED", "SUBMISSION_MADE", "GRADE_UPDATED"
  resource_type VARCHAR(50),  -- "quiz", "submission", "user"
  resource_id VARCHAR(50),
  details JSONB,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_created ON audit_logs(created_at);
```

**Purpose:** Security audit trail and debugging. Helps track suspicious activities and system usage patterns.

---

### 3. Key REST API Endpoints

#### Endpoint 1: Create Quiz

**Purpose:** Teachers create new quizzes with questions

```
POST /api/quizzes
```

**Authentication:** Required (JWT token, role: TEACHER)

**Request Body:**

```json
{
  "title": "Introduction to React Hooks",
  "description": "Test your understanding of useState, useEffect, and custom hooks",
  "startAt": "2024-03-20T09:00:00Z",
  "endAt": "2024-03-22T23:59:59Z",
  "durationMinutes": 45,
  "published": false,
  "questions": [
    {
      "order": 1,
      "text": "Which hook is used for side effects?",
      "type": "MCQ",
      "options": ["useState", "useEffect", "useContext", "useReducer"],
      "correctAnswer": "1",
      "points": 2
    },
    {
      "order": 2,
      "text": "useState returns an array with two elements.",
      "type": "TF",
      "correctAnswer": "true",
      "points": 1
    },
    {
      "order": 3,
      "text": "Explain the difference between useEffect and useLayoutEffect.",
      "type": "SHORT",
      "points": 5
    }
  ]
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "id": "qz_abc123",
    "title": "Introduction to React Hooks",
    "teacherId": "usr_teacher1",
    "published": false,
    "questionCount": 3,
    "totalPoints": 8,
    "createdAt": "2024-03-15T10:30:00Z"
  },
  "message": "Quiz created successfully"
}
```

**Error Response (400 Bad Request):**

```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Duration must be between 5 and 180 minutes",
  "details": {
    "field": "durationMinutes",
    "value": 200
  }
}
```

---

#### Endpoint 2: Submit Quiz Answers

**Purpose:** Students submit their quiz answers

```
POST /api/quizzes/:quizId/submissions
```

**Authentication:** Required (JWT token, role: STUDENT)

**Request Body:**

```json
{
  "studentId": "S12345678",
  "answers": [
    {
      "questionId": "q1",
      "answer": "1"
    },
    {
      "questionId": "q2",
      "answer": "true"
    },
    {
      "questionId": "q3",
      "answer": "useEffect runs after render and paint, while useLayoutEffect runs synchronously after DOM mutations but before paint, blocking visual updates."
    }
  ],
  "submittedAt": "2024-03-20T09:42:15Z"
}
```

**Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "submissionId": "sub_xyz789",
    "quizId": "qz_abc123",
    "studentId": "S12345678",
    "autoScore": 2,
    "maxAutoScore": 3,
    "pendingManualGrading": true,
    "submittedAt": "2024-03-20T09:42:15Z",
    "message": "Submission recorded. Waiting for teacher to grade short answer questions."
  }
}
```

**Error Response (409 Conflict):**

```json
{
  "success": false,
  "error": "DUPLICATE_SUBMISSION",
  "message": "You have already submitted this quiz. Multiple submissions are not allowed.",
  "details": {
    "existingSubmissionId": "sub_xyz789",
    "submittedAt": "2024-03-20T09:42:15Z"
  }
}
```

---

#### Endpoint 3: Get Quiz Submissions (Teacher View)

**Purpose:** Teachers retrieve and grade student submissions

```
GET /api/quizzes/:quizId/submissions
```

**Authentication:** Required (JWT token, role: TEACHER, must own quiz)

**Query Parameters:**

- `status` (optional): Filter by grading status (`pending`, `graded`, `all`) - default: `all`
- `sortBy` (optional): Sort field (`submittedAt`, `studentId`, `score`) - default: `submittedAt`
- `order` (optional): Sort order (`asc`, `desc`) - default: `desc`

**Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "quizId": "qz_abc123",
    "quizTitle": "Introduction to React Hooks",
    "totalSubmissions": 25,
    "gradedSubmissions": 18,
    "pendingSubmissions": 7,
    "submissions": [
      {
        "submissionId": "sub_xyz789",
        "studentId": "S12345678",
        "studentName": "John Doe",
        "submittedAt": "2024-03-20T09:42:15Z",
        "autoScore": 2,
        "manualScore": 4,
        "finalScore": 6,
        "maxScore": 8,
        "percentage": 75.0,
        "gradedAt": "2024-03-20T15:30:00Z",
        "answers": [
          {
            "questionId": "q1",
            "questionText": "Which hook is used for side effects?",
            "questionType": "MCQ",
            "studentAnswer": "1",
            "correctAnswer": "1",
            "isCorrect": true,
            "points": 2,
            "maxPoints": 2
          },
          {
            "questionId": "q3",
            "questionText": "Explain the difference between useEffect and useLayoutEffect.",
            "questionType": "SHORT",
            "studentAnswer": "useEffect runs after render and paint...",
            "manualPoints": 4,
            "maxPoints": 5,
            "teacherFeedback": "Good explanation, but could mention cleanup functions."
          }
        ]
      }
    ]
  }
}
```

**Additional Endpoint for Manual Grading:**

```
PATCH /api/submissions/:submissionId/grade
```

**Request Body:**

```json
{
  "questionId": "q3",
  "manualScore": 4,
  "feedback": "Good explanation, but could mention cleanup functions."
}
```

---

## How These Outputs Are Used/Adapted

### Tech Stack Adaptation

The AI-recommended stack aligns perfectly with the MVP requirements. For this no-backend version, we've adapted it by replacing the Express/PostgreSQL backend with a **localStorage-based mock API**. The frontend technologies (React, TypeScript, Vite, Tailwind) are used exactly as recommended. This allows rapid prototyping while maintaining a clear migration path to production.

### Database Schema Usage

Although this MVP doesn't use an actual database, the AI-generated schema serves as the **data model blueprint** for our TypeScript interfaces. The `users`, `quizzes`, `questions`, and `submissions` tables directly map to our TypeScript types in `src/types/index.ts`. The relationships and constraints inform our client-side data validation logic. This ensures our mock API structure matches what a production API would require, making backend integration straightforward.

### API Endpoints Adaptation

The three AI-generated endpoints define our **mock API contract**. In `src/lib/mockApi.ts`, we implement functions like `createQuiz()`, `submitQuiz()`, and `getSubmissions()` that simulate these REST endpoints. They accept the same parameters, return the same data structures, and even simulate network delays. This abstraction means switching from localStorage to real HTTP calls requires only changing the implementation of `mockApi.ts`, not the entire application.

### Development Workflow Impact

By having AI generate these specifications upfront, we saved significant design time and ensured consistency across the system. The specifications serve as documentation for developers and provide a **clear contract** between frontend and future backend. The realistic API structures make the MVP feel production-ready, even though it's entirely client-side.

## Task 3 Rubric Mapping

| Rubric Criteria            | Evidence in Document                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **AI Tool Usage**          | Clear documentation of ChatGPT/Claude prompt with complete context about project requirements                      |
| **Prompt Engineering**     | Structured prompt with background, core features list, and specific output requirements (tech stack, schema, APIs) |
| **Tech Stack Output**      | Comprehensive tech stack with 8+ technologies, each with justification for MVP suitability                         |
| **Database Schema**        | Complete schema with 5 tables, proper SQL syntax, relationships (foreign keys), indexes, and constraints           |
| **API Design**             | Three critical endpoints with HTTP methods, authentication, request/response formats, and error handling           |
| **Adaptation Explanation** | "How These Outputs Are Used/Adapted" section explains practical application to MVP and production migration path   |
