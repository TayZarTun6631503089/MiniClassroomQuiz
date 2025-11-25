# System Architecture

## Overview

The Mini Classroom Quiz System is a client-side web application that simulates a full-stack architecture using localStorage as a persistence layer. This design allows for rapid prototyping and deployment without backend infrastructure while maintaining a clear separation of concerns that mirrors production systems.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Browser"
        UI[React UI Components]
        Router[React Router]
        State[React State Management]
        MockAPI[Mock API Layer]
        Storage[(localStorage)]
    end

    subgraph "User Interface Layer"
        Login[Login Simulation]
        StudentDash[Student Dashboard]
        TeacherConsole[Teacher Console]
        QuizView[Quiz Taking View]
    end

    subgraph "Mock Backend Services"
        Auth[Auth Service - Mock]
        QuizService[Quiz Service]
        SubmissionService[Submission Service]
        GradingService[Grading Service]
    end

    subgraph "External Services - Placeholders"
        Email[Email Notifications]
        Analytics[Analytics Tracking]
        Export[Data Export]
    end

    subgraph "Data Layer"
        Users[Users Data]
        Quizzes[Quizzes Data]
        Submissions[Submissions Data]
        Sessions[Session Data]
    end

    UI --> Router
    Router --> Login
    Router --> StudentDash
    Router --> TeacherConsole
    Router --> QuizView

    Login --> Auth
    StudentDash --> QuizService
    StudentDash --> SubmissionService
    TeacherConsole --> QuizService
    TeacherConsole --> GradingService
    QuizView --> SubmissionService

    Auth --> MockAPI
    QuizService --> MockAPI
    SubmissionService --> MockAPI
    GradingService --> MockAPI

    MockAPI --> Storage
    Storage --> Users
    Storage --> Quizzes
    Storage --> Submissions
    Storage --> Sessions

    MockAPI -.->|Console Logging| Analytics
    TeacherConsole -.->|Future Feature| Email
    GradingService -.->|Future Feature| Export

    classDef implemented fill:#4ade80,stroke:#22c55e,stroke-width:2px
    classDef placeholder fill:#fbbf24,stroke:#f59e0b,stroke-width:2px
    classDef storage fill:#60a5fa,stroke:#3b82f6,stroke-width:2px

    class UI,Router,State,MockAPI,Login,StudentDash,TeacherConsole,QuizView,Auth,QuizService,SubmissionService,GradingService implemented
    class Email,Analytics,Export placeholder
    class Storage,Users,Quizzes,Submissions,Sessions storage
```

## Component Architecture

```mermaid
graph LR
    subgraph "Pages"
        P1[LoginSim]
        P2[Dashboard - Student]
        P3[TeacherConsole]
    end

    subgraph "Shared Components"
        C1[Header]
        C2[Toast]
        C3[QuizCard]
        C4[ResultsCard]
    end

    subgraph "Student Components"
        C5[SubmitModal]
    end

    subgraph "Teacher Components"
        C6[QuizBuilder]
        C7[QuestionEditor]
    end

    subgraph "Core Services"
        S1[mockApi.ts]
        S2[seed.ts]
        S3[helpers.ts]
    end

    P1 --> S1
    P2 --> C1
    P2 --> C3
    P2 --> C5
    P2 --> S1
    P3 --> C1
    P3 --> C6
    P3 --> C7
    P3 --> C4
    P3 --> S1

    C6 --> C7
    C5 --> S1
    C6 --> S1

    S1 --> S2
    S1 --> S3

    C1 --> C2
```

## Data Flow Diagram

```mermaid
sequenceDiagram
    participant S as Student
    participant UI as React UI
    participant API as Mock API
    participant LS as localStorage
    participant T as Teacher

    Note over S,T: Student Takes Quiz Flow
    S->>UI: Select Quiz & Start
    UI->>API: getQuiz(quizId)
    API->>LS: Read quiz data
    LS-->>API: Quiz with questions
    API-->>UI: Quiz data
    UI->>S: Display quiz with timer
    S->>UI: Submit answers
    UI->>API: createSubmission(answers)
    API->>API: Auto-grade MCQ/TF
    API->>LS: Store submission
    LS-->>API: Confirmation
    API-->>UI: Submission result
    UI->>S: Show auto-score

    Note over S,T: Teacher Grading Flow
    T->>UI: View Submissions
    UI->>API: getSubmissions(quizId)
    API->>LS: Read submissions
    LS-->>API: Submission list
    API-->>UI: Submissions data
    T->>UI: Grade short answer
    UI->>API: updateGrade(submissionId, score)
    API->>LS: Update submission
    LS-->>API: Confirmation
    API-->>UI: Updated submission
    UI->>T: Show updated score
```

## Component Descriptions

### Frontend Layer (React + TypeScript + Vite)

**Purpose:** Provides the user interface and client-side logic for the quiz system.

**Key Components:**

- **App.tsx**: Root component with routing logic and authentication state management
- **LoginSim.tsx**: Mock authentication interface allowing role selection (Teacher/Student)
- **Dashboard.tsx**: Student view showing available quizzes, submission forms, and results
- **TeacherConsole.tsx**: Teacher interface for quiz creation, management, and grading
- **Header.tsx**: Navigation bar with user context and logout functionality
- **QuizCard.tsx**: Reusable quiz display component showing metadata and actions
- **QuizBuilder.tsx**: Form for creating/editing quizzes with multiple questions
- **QuestionEditor.tsx**: Component for adding individual questions with type-specific fields
- **SubmitModal.tsx**: Timed quiz-taking interface with countdown and validation
- **ResultsCard.tsx**: Display component for submission results and grading details
- **Toast.tsx**: Notification system for user feedback

**Technologies:** React 18 with hooks (useState, useEffect, useRef), TypeScript for type safety, Tailwind CSS for styling

---

### Mock API Layer (mockApi.ts)

**Purpose:** Simulates a REST API backend by wrapping localStorage operations with realistic async behavior.

**Key Functions:**

- `getUsers()`, `getCurrentUser()`, `setCurrentUser()` - User management
- `getQuizzes()`, `getQuiz()`, `createQuiz()`, `updateQuiz()` - Quiz CRUD operations
- `getSubmissions()`, `createSubmission()`, `updateSubmission()` - Submission handling
- `autoGrade()` - Automatic grading logic for MCQ/TF questions

**Features:**

- Simulated network delay (300-900ms) using `setTimeout`
- Console logging for "network requests" to mimic backend behavior
- Promise-based API for async/await patterns
- Error handling for localStorage quota and data validation

**Production Migration Path:** Replace function implementations with `fetch()` calls to real API endpoints. The function signatures remain unchanged, requiring no modifications to components.

---

### Data Layer (localStorage)

**Purpose:** Browser-based persistence simulating a database.

**Storage Keys:**

- `mcqs_users`: Array of User objects (teachers and students)
- `mcqs_quizzes`: Array of Quiz objects with nested questions
- `mcqs_submissions`: Array of Submission objects with answers and scores
- `mcqs_currentUser`: Currently authenticated user session

**Data Seeding:** On first run, `seed.ts` populates localStorage with 3 students, 2 teachers, and 2 sample quizzes.

**Limitations:**

- Storage limit: ~5-10MB depending on browser
- No concurrent access control (single-user device assumption)
- Data cleared if user clears browser data
- No encryption (plaintext storage)

**Production Migration:** Replace with PostgreSQL/MongoDB with proper indexing, relationships, and security.

---

### Authentication Service (Mock)

**Purpose:** Simulates user authentication and role-based access control.

**Implementation:**

- Dropdown selector showing pre-seeded users
- No password validation (MVP simplification)
- Sets `mcqs_currentUser` in localStorage on selection
- Components check current user role to render appropriate UI
- Logout clears current user session

**Production Requirements:** Replace with JWT tokens, OAuth, or session-based authentication with password hashing (bcrypt) and secure token storage.

---

### Grading Service

**Purpose:** Handles automatic and manual grading workflows.

**Auto-Grading Logic:**

- **MCQ**: Compares student's selected option index with `correctOptionIndex`
- **True/False**: String comparison of student answer with correct answer
- **Short Answer**: Flagged for manual grading (no auto-score)

**Manual Grading Flow:**

1. Teacher views submissions for a quiz
2. System displays short answer questions awaiting grading
3. Teacher assigns points (0 to max points)
4. System calculates `finalScore = autoScore + manualScore`
5. Updated submission stored in localStorage

**Scoring Formula:** `finalScore = Σ(correct MCQ/TF points) + Σ(manually assigned points)`

---

### External Services (Placeholders)

**Purpose:** Represents future integrations for production deployment.

**Email Notifications (Placeholder):**

- Could notify students when quizzes are published
- Send grade notifications when grading is complete
- Production: Integrate SendGrid, AWS SES, or similar service

**Analytics Tracking (Placeholder):**

- Track quiz completion rates
- Monitor average scores and time spent
- Production: Integrate Google Analytics, Mixpanel, or custom analytics

**Data Export (Placeholder):**

- Export quiz results to CSV/Excel
- Generate PDF reports for grading records
- Production: Implement server-side report generation

**Current Implementation:** Console logging only. Comments in code indicate where integrations would be added.

---

## Security Considerations

### Current MVP Implementation

- **Client-side validation only** - All data accessible via browser dev tools
- **No encryption** - localStorage data is plaintext
- **Mock authentication** - No password protection
- **Single-device assumption** - Multiple users on same browser will conflict

### Production Requirements

- Server-side validation and authorization checks
- HTTPS for all communications
- JWT tokens with expiration and refresh mechanisms
- Rate limiting and CSRF protection
- Database encryption at rest
- Secure session management
- Audit logging of all sensitive operations

See [SECURITY_PDPA.md](./SECURITY_PDPA.md) for comprehensive security analysis.

---

## Deployment Architecture (MVP)

```mermaid
graph LR
    Developer[Developer] -->|git push| GitHub[GitHub Repository]
    GitHub -->|Webhook| Vercel[Vercel/Netlify]
    Vercel -->|Build & Deploy| CDN[Edge CDN]
    CDN -->|HTTPS| User[End User Browser]
    User -->|Read/Write| LocalStorage[(localStorage)]

    classDef service fill:#8b5cf6,stroke:#7c3aed,stroke-width:2px
    classDef storage fill:#60a5fa,stroke:#3b82f6,stroke-width:2px

    class GitHub,Vercel,CDN service
    class LocalStorage storage
```

**Deployment Steps:**

1. Push code to GitHub repository
2. Connect repository to Vercel/Netlify
3. Configure build command: `npm run build`
4. Set output directory: `dist`
5. Deploy automatically on every commit

**Access:** Users visit the deployed URL, and the entire application runs in their browser. No server-side rendering or backend services required.

---

## Production Architecture (Future)

```mermaid
graph TB
    subgraph "Client"
        Browser[Web Browser]
    end

    subgraph "CDN"
        Static[Static Assets - React App]
    end

    subgraph "API Layer"
        LoadBalancer[Load Balancer]
        API1[API Server 1]
        API2[API Server 2]
    end

    subgraph "Services"
        Auth[Auth Service]
        Quiz[Quiz Service]
        Grade[Grading Service]
        Notification[Notification Service]
    end

    subgraph "Data Layer"
        Primary[(Primary DB - PostgreSQL)]
        Replica[(Read Replica)]
        Redis[(Redis Cache)]
    end

    subgraph "External"
        Email[Email Service]
        Storage[File Storage - S3]
        Monitor[Monitoring - DataDog]
    end

    Browser -->|HTTPS| Static
    Browser -->|API Calls| LoadBalancer
    LoadBalancer --> API1
    LoadBalancer --> API2
    API1 --> Auth
    API1 --> Quiz
    API1 --> Grade
    API2 --> Auth
    API2 --> Quiz
    API2 --> Grade
    Quiz --> Primary
    Quiz --> Redis
    Grade --> Primary
    Auth --> Primary
    Grade --> Notification
    Notification --> Email
    Quiz --> Storage
    API1 --> Monitor
    Primary -.->|Replication| Replica
```

---

## Task 4 Architecture Rubric Mapping

| Rubric Criteria                    | Evidence in Document                                                                                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------- |
| **System Architecture Diagram**    | Comprehensive Mermaid diagram showing Frontend, Mock API, localStorage, Auth, and External Services |
| **Component Relationships**        | Component Architecture diagram illustrating page-component-service interactions                     |
| **Data Flow**                      | Sequence diagram showing student submission and teacher grading flows                               |
| **Technology Stack Documentation** | Detailed description of React, TypeScript, Vite, Tailwind CSS, and localStorage usage               |
| **Deployment Architecture**        | Both MVP (static deployment) and Production (full-stack) architectures documented                   |
| **Scalability Considerations**     | Production architecture includes load balancing, database replication, and caching                  |
| **Security Architecture**          | Security considerations section addresses authentication, encryption, and production requirements   |
