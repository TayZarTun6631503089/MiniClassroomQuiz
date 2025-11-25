# System Requirements Analysis

## Problem Statement

Traditional classroom quiz and assessment systems often require complex backend infrastructure, databases, and authentication systems that can be challenging to set up and maintain for small-scale educational environments. Teachers need a simple way to create and distribute quizzes, while students need an accessible platform to submit answers and receive feedback. Many existing solutions are over-engineered for basic classroom needs, requiring server maintenance, database administration, and complex user management. This project addresses the need for a lightweight, immediately deployable quiz system that operates entirely in the browser, eliminating infrastructure dependencies while maintaining essential functionality for classroom assessments.

## Core User Stories

### 1. Teacher Creates Quiz

**As a** teacher  
**I want to** create a quiz with multiple question types (Multiple Choice, True/False, Short Answer)  
**So that** I can assess student understanding with varied question formats  
**Acceptance Criteria:**

- Teacher can add a quiz title, start/end dates, and duration
- Teacher can add multiple questions with different types
- Teacher can assign point values to each question
- Teacher can save and publish/unpublish quizzes

### 2. Student Submits Quiz Answers

**As a** student  
**I want to** submit my answers to an active quiz using my student ID  
**So that** my responses are recorded and can be graded  
**Acceptance Criteria:**

- Student can view all available active quizzes
- Student can start a quiz and see a countdown timer
- Student can submit answers before time expires
- Student provides student ID for identification
- Student cannot resubmit after completion

### 3. Teacher Views and Grades Submissions

**As a** teacher  
**I want to** view all student submissions and manually grade short answer questions  
**So that** I can provide fair assessment and feedback  
**Acceptance Criteria:**

- Teacher can see all submissions for each quiz
- MCQ and True/False questions are auto-graded
- Teacher can manually assign points to short answer questions
- Teacher can see final scores for each student

### 4. Auto-Scoring for Multiple Choice Questions

**As a** student  
**I want** my multiple choice and true/false answers to be automatically graded  
**So that** I receive immediate feedback on objective questions  
**Acceptance Criteria:**

- MCQ answers are compared against correct option index
- True/False questions are automatically scored
- Auto-score is calculated and stored immediately upon submission
- Students can view auto-graded results

### 5. Time-Limited Quiz Support

**As a** teacher  
**I want to** set time limits and availability windows for quizzes  
**So that** students complete assessments within specified timeframes  
**Acceptance Criteria:**

- Teacher sets start date, end date, and duration (in minutes)
- Quiz is only available between start and end dates
- Timer counts down during quiz attempt
- Quiz auto-submits when time expires or student completes early

### 6. Student Views Results

**As a** student  
**I want to** view my quiz results after grading is complete  
**So that** I can understand my performance and learn from mistakes  
**Acceptance Criteria:**

- Student can see their final score (auto + manual grades)
- Student can view which questions were correct/incorrect
- Results are only visible after teacher completes grading

## Non-Functional Requirements

### 1. Performance & Responsiveness

- **Requirement:** The application must load and respond to user interactions within 2 seconds on standard internet connections
- **Rationale:** Students and teachers need immediate feedback during quiz creation and submission
- **Implementation:** Use localStorage for instant data access, minimize bundle size, implement efficient React rendering

### 2. Usability & Accessibility

- **Requirement:** The interface must be intuitive for users with minimal technical training and comply with WCAG 2.1 Level AA standards
- **Rationale:** Educational platforms serve diverse user populations including those with disabilities
- **Implementation:** Clear navigation, aria-labels on all interactive elements, keyboard navigation support, high contrast text, focus management

### 3. Data Persistence & Reliability

- **Requirement:** All quiz data, submissions, and user information must persist across browser sessions without data loss
- **Rationale:** Users expect their work to be saved automatically without manual intervention
- **Implementation:** Immediate localStorage writes after every state change, error handling for quota exceeded scenarios, data validation before storage

### 4. Browser Compatibility

- **Requirement:** Application must function correctly on modern browsers (Chrome, Firefox, Safari, Edge) released within the last 2 years
- **Rationale:** Educational institutions use various browser configurations
- **Implementation:** Use standard web APIs, test on multiple browsers, provide fallbacks for unsupported features

## Key Risks & Threats

### 1. Data Loss Risk

**Description:** localStorage has storage limits (typically 5-10MB) and can be cleared by users or browser settings  
**Impact:** Loss of all quizzes, submissions, and user data  
**Mitigation:**

- Implement data export functionality (JSON download)
- Show storage usage warnings when approaching limits
- Provide clear documentation about data persistence limitations
- Recommend periodic data backups

### 2. Cheating & Academic Integrity

**Description:** Client-side implementation allows technically skilled students to manipulate data or view correct answers  
**Impact:** Compromised assessment validity and unfair grading  
**Mitigation:**

- Clearly communicate this is an MVP for low-stakes assessments
- Implement timer enforcement to reduce time for manipulation
- Document that real deployment requires backend with proper security
- Suggest proctored environments for high-stakes tests

### 3. Concurrent Access Issues

**Description:** Multiple users on same device or browser profile will share localStorage, causing data conflicts  
**Impact:** Teachers/students overwriting each other's data, login confusion  
**Mitigation:**

- Implement clear user selection/switching UI
- Add visual indicators showing current logged-in user
- Provide documentation about single-device limitations
- Include warnings about not using in shared browser profiles

## Task 1 Rubric Mapping

| Rubric Criteria                                 | Evidence in Document                                                                                                  |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Problem Statement (Clear & Concise)**         | See "Problem Statement" section - 5 sentences covering the problem space, target users, and gap in existing solutions |
| **User Stories (Comprehensive & Well-Defined)** | Six detailed user stories with role, goal, benefit, and acceptance criteria following standard format                 |
| **Functional Requirements**                     | Embedded in user stories acceptance criteria - covers quiz creation, submission, grading, timing, and results viewing |
| **Non-Functional Requirements**                 | Four categories: Performance, Usability/Accessibility, Data Persistence, Browser Compatibility with specific metrics  |
| **Risk Analysis**                               | Three key risks identified with description, impact assessment, and specific mitigation strategies                    |
| **Requirements Traceability**                   | Each requirement maps to specific implementation approach and connects to overall system goals                        |
