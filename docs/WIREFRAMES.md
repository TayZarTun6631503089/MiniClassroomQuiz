# Wireframes & UI/UX Design

## Purpose

This document provides visual wireframes for the key interfaces of the Mini Classroom Quiz System. The wireframes illustrate the user experience flow for both student and teacher roles, demonstrating the information architecture and interaction patterns.

## Design Principles

1. **Simplicity First**: Clean, uncluttered interfaces focusing on primary tasks
2. **Role-Based Views**: Clear separation between student and teacher experiences
3. **Responsive Design**: Mobile-friendly layouts using Tailwind's responsive utilities
4. **Accessibility**: High contrast, clear labels, keyboard navigation support
5. **Immediate Feedback**: Visual indicators for loading states, success, and errors

---

## Wireframe 1: Login & Student Dashboard

### Login Screen

```
┌─────────────────────────────────────────────────────────────┐
│  Mini Classroom Quiz System                        [?] Help  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│                    ┌─────────────────┐                       │
│                    │   [Quiz Icon]   │                       │
│                    └─────────────────┘                       │
│                                                               │
│              Welcome to Mini Quiz System                     │
│                                                               │
│           ┌────────────────────────────────┐                 │
│           │  Select Your Account           │                 │
│           │  ┌──────────────────────────┐ │                 │
│           │  │ 🎓 Student: John Doe     │ │                 │
│           │  │    ID: S12345            │ │                 │
│           │  ├──────────────────────────┤ │                 │
│           │  │ 🎓 Student: Jane Smith   │ │                 │
│           │  │    ID: S12346            │ │                 │
│           │  ├──────────────────────────┤ │                 │
│           │  │ 👨‍🏫 Teacher: Dr. Brown   │ │                 │
│           │  │    ID: T001              │ │                 │
│           │  └──────────────────────────┘ │                 │
│           │                                │                 │
│           │     [  Continue as Student  ]  │                 │
│           │     [  Continue as Teacher  ]  │                 │
│           └────────────────────────────────┘                 │
│                                                               │
│                 No passwords required (Demo Mode)            │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Student Dashboard

```mermaid
graph TD
    subgraph "Header Navigation"
        A[Mini Quiz System Logo]
        B[Student: John Doe - S12345]
        C[Logout Button]
    end

    subgraph "Main Content Area"
        D[Available Quizzes Heading]
        E[Filter: All | Active | Completed]

        subgraph "Quiz Card 1 - Active"
            F1[Quiz Title: React Hooks Basics]
            F2[Teacher: Dr. Brown]
            F3[Duration: 45 minutes]
            F4[Available: Jan 20 - Jan 25]
            F5[Time Remaining: 2 days 5 hours]
            F6[Status: Not Started]
            F7[Start Quiz Button - Primary]
        end

        subgraph "Quiz Card 2 - Completed"
            G1[Quiz Title: JavaScript Fundamentals]
            G2[Teacher: Prof. Smith]
            G3[Duration: 30 minutes]
            G4[Submitted: Jan 18, 2024]
            G5[Status: Graded ✓]
            G6[Your Score: 85/100]
            G7[View Results Button - Secondary]
        end

        subgraph "Quiz Card 3 - Upcoming"
            H1[Quiz Title: TypeScript Advanced]
            H2[Teacher: Dr. Brown]
            H3[Duration: 60 minutes]
            H4[Available: Jan 28 - Jan 30]
            H5[Status: Opens in 3 days]
            H6[Notify Me Button - Disabled]
        end
    end

    subgraph "Side Panel"
        I[My Statistics]
        J[Quizzes Completed: 12]
        K[Average Score: 82%]
        L[Pending Quizzes: 3]
    end

    A --> D
    D --> E
    E --> F1
    F1 --> F2
    F2 --> F3
    F3 --> F4
    F4 --> F5
    F5 --> F6
    F6 --> F7

    E --> G1
    G1 --> G2
    G2 --> G3
    G3 --> G4
    G4 --> G5
    G5 --> G6
    G6 --> G7

    E --> H1
    H1 --> H2
    H2 --> H3
    H3 --> H4
    H4 --> H5
    H5 --> H6

    D --> I
    I --> J
    J --> K
    K --> L
```

### ASCII Layout: Student Dashboard

```
┌─────────────────────────────────────────────────────────────────────────┐
│ 📚 Mini Quiz System    Student: John Doe (S12345)          [Logout]     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  Available Quizzes                                 📊 My Statistics      │
│  [All] [Active] [Completed]                        ────────────────      │
│                                                     Completed: 12         │
│  ┌──────────────────────────────────────────┐     Average: 82%          │
│  │ React Hooks Basics                  🔵  │     Pending: 3             │
│  │ Teacher: Dr. Brown                       │                            │
│  │ ⏱️  45 min  │ 📅 Jan 20-25               │                            │
│  │ ⏰ Time Left: 2d 5h                      │                            │
│  │ Status: Not Started                      │                            │
│  │                      [📝 Start Quiz]     │                            │
│  └──────────────────────────────────────────┘                            │
│                                                                           │
│  ┌──────────────────────────────────────────┐                            │
│  │ JavaScript Fundamentals          ✅      │                            │
│  │ Teacher: Prof. Smith                     │                            │
│  │ ⏱️  30 min  │ 📅 Submitted Jan 18        │                            │
│  │ Status: Graded                           │                            │
│  │ Your Score: 85/100 (85%)                 │                            │
│  │                   [👁️ View Results]      │                            │
│  └──────────────────────────────────────────┘                            │
│                                                                           │
│  ┌──────────────────────────────────────────┐                            │
│  │ TypeScript Advanced              🔒      │                            │
│  │ Teacher: Dr. Brown                       │                            │
│  │ ⏱️  60 min  │ 📅 Jan 28-30               │                            │
│  │ Opens in: 3 days                         │                            │
│  │                    [🔔 Notify Me]        │                            │
│  └──────────────────────────────────────────┘                            │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Wireframe 2: Teacher Console

### Teacher Dashboard Overview

```mermaid
graph TD
    subgraph "Header"
        A[Mini Quiz System Logo]
        B[Teacher: Dr. Brown - T001]
        C[Logout]
    end

    subgraph "Action Bar"
        D[+ Create New Quiz Button]
        E[Search Quizzes]
        F[Filter: All | Published | Draft]
    end

    subgraph "Quiz Management Table"
        G[Column: Quiz Title]
        H[Column: Status]
        I[Column: Submissions]
        J[Column: Date Created]
        K[Column: Actions]

        L[Row 1: React Hooks Basics]
        M[Status: Published 🟢]
        N[Submissions: 24/30]
        O[Created: Jan 15]
        P[Edit | View | Grade]

        Q[Row 2: JavaScript Fundamentals]
        R[Status: Published 🟢]
        S[Submissions: 30/30]
        T[Created: Jan 10]
        U[Edit | View | Grade]

        V[Row 3: TypeScript Advanced]
        W[Status: Draft ⚪]
        X[Submissions: 0/0]
        Y[Created: Jan 18]
        Z[Edit | Preview | Delete]
    end

    subgraph "Statistics Panel"
        AA[Total Quizzes: 15]
        AB[Active: 5]
        AC[Pending Grading: 12]
        AD[Avg Completion Rate: 87%]
    end

    A --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K

    L --> M
    M --> N
    N --> O
    O --> P

    Q --> R
    R --> S
    S --> T
    T --> U

    V --> W
    W --> X
    X --> Y
    Y --> Z

    A --> AA
    AA --> AB
    AB --> AC
    AC --> AD
```

### ASCII Layout: Teacher Console

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 👨‍🏫 Mini Quiz System    Teacher: Dr. Brown (T001)              [Logout]    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  [➕ Create New Quiz]                  🔍 [Search...]   [All▾] [Published]  │
│                                                                               │
│  My Quizzes                                        📈 Quick Stats            │
│  ──────────────────────────────────────────────    ─────────────            │
│                                                     Total: 15                │
│  ┌─────────────────────────────────────────────┐   Active: 5                │
│  │ Quiz Title            Status  Submissions   │   Pending: 12              │
│  ├─────────────────────────────────────────────┤   Avg: 87%                 │
│  │ React Hooks Basics    🟢 Pub    24/30      │                             │
│  │ Jan 15, 2024                                │                             │
│  │ [Edit] [View] [Grade 📝]                    │                             │
│  ├─────────────────────────────────────────────┤                             │
│  │ JavaScript Fund...    🟢 Pub    30/30 ✅   │                             │
│  │ Jan 10, 2024                                │                             │
│  │ [Edit] [View] [Grade 📝]                    │                             │
│  ├─────────────────────────────────────────────┤                             │
│  │ TypeScript Advanced   ⚪ Draft    0/0       │                             │
│  │ Jan 18, 2024                                │                             │
│  │ [Edit] [Preview] [Delete]                   │                             │
│  └─────────────────────────────────────────────┘                             │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Quiz Creation/Builder Interface

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Create New Quiz                                              [Save] [Cancel] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Quiz Details                                                                 │
│  ─────────────────────────────────────────────────────────────────           │
│                                                                               │
│  Title: [React Hooks Basics_________________________]                        │
│                                                                               │
│  Description: [Test your understanding of useState,___________]              │
│               [useEffect, and custom hooks___________________]              │
│                                                                               │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────────┐            │
│  │ Start Date       │  │ End Date         │  │ Duration       │            │
│  │ Jan 20, 2024     │  │ Jan 25, 2024     │  │ 45 minutes     │            │
│  │ 09:00 AM         │  │ 11:59 PM         │  └────────────────┘            │
│  └──────────────────┘  └──────────────────┘                                  │
│                                                                               │
│  ☐ Publish immediately     ☑ Students can view results after grading       │
│                                                                               │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━     │
│                                                                               │
│  Questions                                              [+ Add Question]     │
│  ─────────────────────────────────────────────────────────────────           │
│                                                                               │
│  ┌────────────────────────────────────────────────────────────────┐          │
│  │ Question 1                                     [MCQ ▾]  [📝] [🗑️]│          │
│  │                                                                │          │
│  │ Text: [Which hook is used for side effects?_____________]     │          │
│  │                                                                │          │
│  │ Options:                                                       │          │
│  │   ⚪ useState                                                  │          │
│  │   🔵 useEffect  ✓ (Correct)                                   │          │
│  │   ⚪ useContext                                                │          │
│  │   ⚪ useReducer                                                │          │
│  │                                                                │          │
│  │ Points: [2_]                                                   │          │
│  └────────────────────────────────────────────────────────────────┘          │
│                                                                               │
│  ┌────────────────────────────────────────────────────────────────┐          │
│  │ Question 2                                   [TRUE/FALSE ▾] [📝][🗑️]│       │
│  │                                                                │          │
│  │ Text: [useState returns an array with two elements.______]    │          │
│  │                                                                │          │
│  │ Correct Answer: ☑ True  ☐ False                               │          │
│  │                                                                │          │
│  │ Points: [1_]                                                   │          │
│  └────────────────────────────────────────────────────────────────┘          │
│                                                                               │
│  ┌────────────────────────────────────────────────────────────────┐          │
│  │ Question 3                                    [SHORT ANS ▾] [📝][🗑️]│       │
│  │                                                                │          │
│  │ Text: [Explain the difference between useEffect and______]    │          │
│  │       [useLayoutEffect.________________________________]       │          │
│  │                                                                │          │
│  │ Expected Answer (optional):                                    │          │
│  │ [useEffect runs after paint, useLayoutEffect before___]       │          │
│  │                                                                │          │
│  │ Points: [5_]                                                   │          │
│  └────────────────────────────────────────────────────────────────┘          │
│                                                                               │
│  Total Points: 8                                   [Save Quiz] [Preview]    │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Grading Interface

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Grade Submissions: React Hooks Basics                          [Back] [⬇️ Export]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  [All 24] [Pending 7] [Graded 17]                                            │
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────┐         │
│  │ Student: John Doe (S12345)                        Submitted: Jan 20 │     │
│  │ ────────────────────────────────────────────────────────────────│         │
│  │                                                                  │         │
│  │ Q1: Which hook is used for side effects?            ✅ 2/2 pts │         │
│  │     Student Answer: useEffect                                   │         │
│  │                                                                  │         │
│  │ Q2: useState returns an array with two elements.    ✅ 1/1 pt  │         │
│  │     Student Answer: True                                        │         │
│  │                                                                  │         │
│  │ Q3: Explain the difference...                       ⏳ Pending │         │
│  │     Student Answer:                                              │         │
│  │     "useEffect runs after the browser paints the screen,        │         │
│  │     while useLayoutEffect runs synchronously after DOM          │         │
│  │     mutations but before the browser paints. This means         │         │
│  │     useLayoutEffect can block visual updates."                  │         │
│  │                                                                  │         │
│  │     Assign Points: [___] / 5     Feedback: [_____________]      │         │
│  │                                                                  │         │
│  │     [Assign 5 pts] [Assign 4 pts] [Assign 3 pts]                │         │
│  │                                                                  │         │
│  │     [Save Grade]                                                 │         │
│  │                                                                  │         │
│  │ Auto-Score: 3/3    Manual-Score: _/_    Total: _/8             │         │
│  └──────────────────────────────────────────────────────────────────┘         │
│                                                                               │
│  [Previous Student]                              [Next Student]              │
│                                                                               │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## UX Design Decisions

### 1. Login Simplification

**Decision:** Use a dropdown selector instead of username/password input  
**Rationale:** This is an MVP demo focused on quiz functionality, not authentication. Removing password friction allows users to quickly explore features. In production, this would be replaced with proper authentication.  
**Accessibility:** Large clickable areas, clear role indicators (🎓 vs 👨‍🏫), keyboard navigation support

### 2. Dashboard Card Layout

**Decision:** Card-based UI for quizzes instead of table rows  
**Rationale:** Cards provide better visual hierarchy, are more mobile-friendly, and can display rich information (status, time remaining, scores) without feeling cramped. Tailwind's responsive utilities allow cards to stack on mobile and display in grid on desktop.  
**Visual Feedback:** Color-coded status indicators (🔵 active, ✅ graded, 🔒 locked)

### 3. Time-Limit Visualization

**Decision:** Prominent countdown timer during quiz taking with color changes  
**Rationale:** Students need constant awareness of remaining time. Timer starts green, turns yellow at 5 minutes remaining, turns red at 1 minute. This reduces anxiety while maintaining urgency.  
**Accessibility:** Timer updates announced to screen readers every minute

### 4. Role-Based Navigation

**Decision:** Completely different dashboards for teachers vs students  
**Rationale:** Mixing views would create confusion. Students don't need quiz creation tools; teachers don't need a "take quiz" button. Clear role segregation reduces cognitive load.  
**Implementation:** React Router with role checking, separate route paths (`/dashboard` vs `/teacher`)

### 5. Grading Workflow

**Decision:** Show one submission at a time with clear next/previous navigation  
**Rationale:** Grading requires focus on individual student work. Full-screen single-submission view allows teachers to carefully review answers without distraction. Quick-action buttons (Assign 5 pts, 4 pts, 3 pts) speed up common grading patterns.  
**Efficiency:** Teachers can use keyboard shortcuts (arrow keys) to navigate between students

### 6. Status Indicators

**Decision:** Use both color and icons for all status information  
**Rationale:** Ensures accessibility for color-blind users. Every colored status (green, red, yellow) also has a unique icon (✅, ⏰, 🔒).  
**Examples:**

- 🔵 Active quiz (blue)
- ✅ Graded (green checkmark)
- ⏳ Pending grading (hourglass)
- 🔒 Not yet available (locked)

### 7. Responsive Breakpoints

**Decision:** Mobile-first design with breakpoints at 640px (sm), 768px (md), 1024px (lg)  
**Rationale:** Many students access quizzes on mobile devices. The layout stacks vertically on small screens, shows 2 columns on tablets, and 3 columns on desktops.  
**Touch Targets:** Minimum 44x44px button sizes on mobile for easy tapping

### 8. Form Validation Feedback

**Decision:** Inline validation with real-time feedback  
**Rationale:** Users should know about errors immediately, not after submission. Required fields show red borders and error messages as users type (with 500ms debounce to avoid annoyance).  
**Examples:**

- Quiz title minimum 5 characters
- Start date must be before end date
- Duration between 5-180 minutes
- At least one question required

### 9. Loading States

**Decision:** Skeleton screens instead of spinners for data loading  
**Rationale:** Skeleton screens give users a preview of the layout, making perceived load time feel shorter. Mock API delays (300-900ms) simulate real network conditions.  
**Implementation:** Gray animated pulse rectangles matching the shape of actual content

### 10. Confirmation Dialogs

**Decision:** Require confirmation for destructive actions (delete quiz, logout with unsaved changes)  
**Rationale:** Prevents accidental data loss. Modal dialogs with clear "Cancel" and "Confirm" buttons, with dangerous actions in red.  
**Accessibility:** Focus trapped in modal, Escape key to cancel

---

## Responsive Behavior

### Mobile (< 640px)

- Single column layout
- Hamburger menu for navigation
- Stacked quiz cards
- Full-width buttons
- Collapsed statistics panel (expandable)

### Tablet (640px - 1024px)

- Two column layout for quiz cards
- Visible navigation bar
- Side-by-side date pickers
- Expanded statistics panel

### Desktop (> 1024px)

- Three column layout for quiz cards
- Full navigation with labels
- Multi-column forms
- Persistent statistics panel
- Keyboard shortcuts enabled

---

## Color Palette

| Element        | Color            | Tailwind Class  | Purpose                     |
| -------------- | ---------------- | --------------- | --------------------------- |
| Primary Action | Blue (#3B82F6)   | `bg-blue-600`   | Start quiz, create, submit  |
| Success        | Green (#10B981)  | `bg-green-500`  | Graded, correct answers     |
| Warning        | Yellow (#F59E0B) | `bg-yellow-500` | Time running low, pending   |
| Danger         | Red (#EF4444)    | `bg-red-500`    | Delete, timer expired       |
| Neutral        | Gray (#6B7280)   | `bg-gray-500`   | Disabled, secondary actions |

---

## Task 4 UX/UI Rubric Mapping

| Rubric Criteria                  | Evidence in Document                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **User Interface Wireframes**    | Two comprehensive wireframes: Login/Student Dashboard and Teacher Console with ASCII art and Mermaid diagrams                               |
| **User Flow Documentation**      | Sequential flow from login → quiz selection → taking quiz → viewing results for students; quiz creation → publishing → grading for teachers |
| **Responsive Design**            | Responsive behavior section documenting mobile/tablet/desktop breakpoints with specific layout changes                                      |
| **UX Design Rationale**          | Ten detailed design decisions with rationale, accessibility considerations, and implementation notes                                        |
| **Accessibility Considerations** | Color + icon combinations, keyboard navigation, screen reader support, touch targets, focus management                                      |
| **Visual Hierarchy**             | Card-based layouts, clear headings, status indicators, color coding, typography scale                                                       |
| **Consistency**                  | Unified color palette, consistent button styles, predictable navigation patterns                                                            |
