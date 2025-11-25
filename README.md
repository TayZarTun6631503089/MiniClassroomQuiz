# Mini Classroom Quiz System

A lightweight, browser-based classroom quiz platform where teachers create questions and students submit answers using their student ID. This MVP demonstrates a complete quiz management system without requiring any backend infrastructure, using localStorage to simulate a full-stack application.

## 🎯 Project Overview

**One-Sentence Description:** A lightweight classroom quiz platform where teachers create questions and students submit answers using their student ID.

**Purpose:** This project serves as an MVP (Minimum Viable Product) for educational assessments, demonstrating how modern web technologies can create functional applications without traditional backend infrastructure. It's ideal for small classrooms, workshops, or as a learning tool for understanding full-stack architecture patterns.

## ✨ Key Features

### For Students

- 📝 **Take Quizzes**: Start timed quizzes with multiple question types (MCQ, True/False, Short Answer)
- ⏱️ **Timer Enforcement**: Visual countdown timer with auto-submission when time expires
- 📊 **View Results**: See detailed results after teacher grading
- 🔒 **Single Submission**: Prevents multiple submissions per quiz
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### For Teachers

- ➕ **Create Quizzes**: Build quizzes with mixed question types
- 📅 **Schedule Quizzes**: Set start/end dates and duration limits
- 📤 **Publish Control**: Publish or unpublish quizzes
- ✅ **Auto-Grading**: Automatic grading for MCQ and True/False questions
- ✏️ **Manual Grading**: Grade short answer questions with custom feedback
- 📈 **View Submissions**: See all student submissions in one place

### Technical Features

- 🎨 **Modern UI**: Built with React 18 and Tailwind CSS
- 🔐 **Mock Firebase Auth**: Complete authentication system with sign-in/sign-up
- 💾 **Mock API**: localStorage wrapper simulating backend with network delays
- 🔒 **Role-Based Access**: Separate interfaces for students and teachers
- ♿ **Accessible**: WCAG 2.1 Level AA compliant with aria labels and keyboard navigation
- 📦 **Zero Dependencies**: No database or backend server required

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation & Running

1. **Clone the repository:**

   ```bash
   git clone https://github.com/TayZarTun6631503089/MiniClassroomQuiz.git
   cd MiniClassroomQuiz
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in terminal)

5. **Create an account:**

   - Click "Sign up" on the sign-in page
   - Fill in your details and select your role (Student/Teacher)
   - For students, enter your student ID
   - Create a password (minimum 6 characters)

   > **Note**: This uses a mock Firebase authentication system stored in localStorage. All data is stored locally in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

The build output will be in the `dist/` folder, ready for deployment to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📚 Documentation

Comprehensive documentation is available in the `docs/` folder:

- **[SYSTEM_REQUIREMENTS.md](./docs/SYSTEM_REQUIREMENTS.md)**: Problem statement, user stories, non-functional requirements, and risk analysis
- **[SECURITY_PDPA.md](./docs/SECURITY_PDPA.md)**: OWASP Top 10 security considerations, PDPA data flow, and security checklist
- **[AI_PROMPTS.md](./docs/AI_PROMPTS.md)**: AI-generated tech stack recommendations, database schema, and API design
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)**: System architecture diagrams, component descriptions, and deployment architecture
- **[WIREFRAMES.md](./docs/WIREFRAMES.md)**: UI/UX wireframes, design decisions, and user flow diagrams

## 🏗️ Project Structure

```
MiniClassroomQuiz/
├── docs/                      # Documentation files
│   ├── AI_PROMPTS.md
│   ├── ARCHITECTURE.md
│   ├── SECURITY_PDPA.md
│   ├── SYSTEM_REQUIREMENTS.md
│   └── WIREFRAMES.md
├── public/
│   └── favicon.svg           # Application icon
├── src/
│   ├── components/           # React components
│   │   ├── Header.tsx
│   │   ├── QuizCard.tsx
│   │   ├── QuizBuilder.tsx
│   │   ├── QuestionEditor.tsx
│   │   ├── SubmitModal.tsx
│   │   ├── ResultsCard.tsx
│   │   └── Toast.tsx
│   ├── lib/                  # Core libraries
│   │   ├── mockApi.ts        # localStorage wrapper with simulated delays
│   │   └── seed.ts           # Sample data
│   ├── pages/                # Page components
│   │   ├── Dashboard.tsx     # Student view
│   │   ├── TeacherConsole.tsx# Teacher view
│   │   └── LoginSim.tsx      # Mock authentication
│   ├── types/
│   │   └── index.ts          # TypeScript interfaces
│   ├── utils/
│   │   └── helpers.ts        # Utility functions
│   ├── App.tsx               # Root component
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles with Tailwind
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.cjs
└── README.md
```

## 💡 Usage Guide

### Student Workflow

1. **Login**: Select your student account from the dropdown
2. **View Quizzes**: See all published quizzes on the dashboard
3. **Start Quiz**: Click "Start Quiz" on an active quiz
4. **Answer Questions**: Complete all questions within the time limit
5. **Submit**: Submit your answers (auto-submits when time expires)
6. **View Results**: Return later to see your graded results

### Teacher Workflow

1. **Login**: Select your teacher account from the dropdown
2. **Create Quiz**: Click "Create New Quiz"
3. **Add Questions**: Add multiple questions with different types:
   - **Multiple Choice**: Select the correct option
   - **True/False**: Mark the correct answer
   - **Short Answer**: Students type their response (requires manual grading)
4. **Set Duration**: Specify quiz duration in minutes
5. **Publish**: Make the quiz available to students
6. **Grade Submissions**: View student submissions and grade short answers

## 🔧 Technology Stack

| Category               | Technology     | Purpose                                         |
| ---------------------- | -------------- | ----------------------------------------------- |
| **Frontend Framework** | React 18       | Component-based UI library                      |
| **Build Tool**         | Vite 5         | Fast development server and optimized builds    |
| **Language**           | TypeScript 5   | Type safety and improved developer experience   |
| **Styling**            | Tailwind CSS 3 | Utility-first CSS framework                     |
| **State Management**   | React Hooks    | Built-in state management (useState, useEffect) |
| **Data Storage**       | localStorage   | Browser-based persistence (simulated backend)   |
| **Mock API**           | Custom wrapper | Simulates REST API with delays and logging      |

## 🔐 Security Considerations

**⚠️ Important: This is an MVP with client-side only implementation.**

### Current Limitations

- All data stored in browser localStorage (unencrypted)
- No real authentication (mock user selection)
- Client-side validation only
- Technically skilled users can manipulate data via browser dev tools

### For Production Deployment

To use this system in a real educational environment, you must:

1. Implement server-side authentication (JWT, OAuth)
2. Replace localStorage with a database (PostgreSQL, MongoDB)
3. Add server-side validation and authorization
4. Encrypt sensitive data at rest and in transit (HTTPS)
5. Implement rate limiting and CSRF protection
6. Add audit logging for all operations

See [SECURITY_PDPA.md](./docs/SECURITY_PDPA.md) for detailed security analysis.

## 🎯 Educational Value

This project demonstrates:

- **Full-Stack Patterns**: Even without a backend, the architecture mimics production systems
- **React Best Practices**: Hooks, component composition, prop drilling alternatives
- **TypeScript Usage**: Interfaces, type safety, and type inference
- **API Design**: RESTful patterns, async/await, error handling
- **UX Considerations**: Loading states, error messages, accessibility
- **Mock Data Strategies**: Seed data, localStorage management, data relationships

## 🙏 Acknowledgments

- Built as part of SPMI x AI project requirements
- Uses AI assistance for documentation and architecture planning
- Inspired by modern educational technology platforms

---

**Note**: This MVP intentionally uses localStorage to demonstrate web application architecture without infrastructure dependencies. For production use, implement proper backend services as outlined in the documentation
