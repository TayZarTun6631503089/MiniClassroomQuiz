# Security & PDPA Compliance

## OWASP Top 10 Relevant Security Considerations

### 1. A01:2021 - Broken Access Control

**Why Relevant:**  
In a classroom quiz system, access control is critical to ensure students cannot view or modify other students' submissions, access teacher-only functions, or manipulate quiz content. Even in a client-side MVP, inadequate access control simulation could allow students to escalate privileges or access unauthorized data.

**Risks in This System:**

- Students accessing teacher console functions
- Students viewing or modifying other students' submissions
- Unauthorized access to correct answers before quiz completion
- Students changing their role from STUDENT to TEACHER

**Mitigation Strategies:**

- Implement role-based UI rendering (STUDENT vs TEACHER views)
- Store current user session in localStorage with role validation on every route
- Hide correct answers from localStorage data exposed to students during active quizzes
- Add clear visual indicators showing current user role and permissions
- Document that production systems must implement server-side access control
- In production: Use JWT tokens, implement role-based access control (RBAC) on backend, validate permissions on every API endpoint

### 2. A03:2021 - Injection (XSS - Cross-Site Scripting)

**Why Relevant:**  
Teachers and students input free-form text in quiz questions, answers, and student IDs. If not properly sanitized, malicious users could inject JavaScript code that executes when other users view the content, potentially stealing data or manipulating the application.

**Risks in This System:**

- Teacher injects `<script>` tags in quiz questions
- Student submits XSS payload in short answer responses
- Malicious code in quiz titles or student names
- Stored XSS persisting in localStorage and executing on page load

**Mitigation Strategies:**

- Use React's built-in XSS protection (JSX automatically escapes text content)
- Never use `dangerouslySetInnerHTML` without sanitization
- Validate and sanitize all user inputs before storage
- Implement Content Security Policy (CSP) headers in production
- Escape special characters in displayed content
- In production: Use DOMPurify or similar library for sanitizing HTML content, implement input validation on backend

### 3. A04:2021 - Insecure Design (Lack of Rate Limiting & Business Logic)

**Why Relevant:**  
Without proper design controls, students could submit multiple quiz attempts, manipulate timers, or repeatedly access the system to extract information. Business logic flaws could allow bypassing quiz time limits or submission restrictions.

**Risks in This System:**

- Students bypassing "one submission per quiz" restriction by clearing localStorage
- Timer manipulation by changing system clock or pausing JavaScript execution
- Brute-force attempts to guess correct answers
- Lack of audit trail for suspicious activities

**Mitigation Strategies:**

- Implement client-side validation for single submission per student per quiz
- Use timestamps and duration checks to validate submission timing
- Store submission state immediately to prevent double submissions
- Add visual warnings when quiz time is about to expire
- Document limitations of client-side security
- In production: Implement server-side rate limiting, use server timestamps for validation, implement request throttling, add CAPTCHA for sensitive operations, maintain audit logs

## PDPA Data Flow Analysis

### Data Collection

The system collects the following personal data:

- **Student Information:** Student ID, name, email (optional), phone (optional)
- **Teacher Information:** Teacher ID, name, email (optional)
- **Assessment Data:** Quiz responses, submission timestamps, grades
- **Usage Data:** Login times, quiz start/completion times (implicit in timestamps)

**Collection Methods:**

- Mock user selection during login (pre-seeded data)
- Student ID input during quiz submission
- Quiz creation and submission forms

**Purpose:** To identify users, track submissions, enable grading, and provide personalized quiz experiences

### Data Processing

**Processing Activities:**

- Storing user credentials (mock) and profiles in localStorage
- Matching student submissions to student IDs
- Auto-grading multiple choice and true/false questions
- Calculating final scores by combining auto and manual grades
- Filtering and displaying quizzes based on user role
- Generating submission reports for teachers

**Processing Logic:**

- Client-side JavaScript functions in mockApi.ts
- No server-side processing (MVP limitation)
- All computations happen in browser

### Data Storage

**Storage Location:** Browser localStorage (client-side only)

**Storage Keys:**

- `mcqs_users` - All user accounts (teachers and students)
- `mcqs_quizzes` - All quiz definitions and questions
- `mcqs_submissions` - All student submissions and grades
- `mcqs_currentUser` - Currently logged-in user session

**Storage Duration:** Indefinite until user clears browser data or localStorage is manually cleared

**Security Measures:**

- localStorage is origin-specific (domain isolated)
- No encryption in MVP (plaintext storage)
- Data accessible only within same browser origin

**PDPA Concern:** localStorage provides no encryption. Production systems must use server-side storage with encryption at rest.

### Data Sharing

**Internal Sharing:**

- Teacher can view all student submissions for their quizzes
- Students can only view their own submissions and results

**External Sharing:**

- **None in MVP** - All data remains in local browser
- No third-party analytics or external services in current implementation
- No data transmission over network

**Future Considerations:**

- Email notifications would require sharing with email service provider
- Analytics integration would share usage data with analytics platform
- Backup/export features would share data with external storage

**PDPA Requirements for Production:**

- Obtain explicit consent before data collection
- Provide clear privacy policy explaining data usage
- Implement data access requests mechanism
- Allow users to delete their data
- Restrict data sharing to necessary parties only
- Maintain data processing agreements with third parties

## Security Checklist

### 1. Input Validation & Sanitization

- [ ] Validate all form inputs (quiz titles, questions, answers, student IDs)
- [ ] Sanitize user-generated content before rendering
- [ ] Implement length limits on text inputs (prevent localStorage overflow)
- [ ] Validate data types (ensure IDs are strings, points are numbers, dates are valid)
- [ ] Check for special characters and potentially malicious patterns

### 2. Access Control & Authorization

- [ ] Verify user role before rendering Teacher/Student-specific UI
- [ ] Check authentication status on every page load
- [ ] Prevent students from accessing teacher console routes
- [ ] Validate user ownership before displaying submissions
- [ ] Hide correct answers from students during active quizzes

### 3. Data Protection & Privacy

- [ ] Store only necessary user information (minimize data collection)
- [ ] Provide clear documentation about data storage in localStorage
- [ ] Implement data export functionality for backup
- [ ] Add user logout functionality to clear session data
- [ ] Document PDPA compliance requirements for production deployment

### 4. Session Management

- [ ] Implement proper session initialization on app load
- [ ] Clear session data on logout
- [ ] Validate session integrity on protected routes
- [ ] Handle missing or corrupted session data gracefully
- [ ] Provide clear indication of logged-in user

### 5. Error Handling & Logging

- [ ] Implement try-catch blocks around localStorage operations
- [ ] Handle localStorage quota exceeded errors
- [ ] Log security-relevant events to console (in MVP) / secure logs (in production)
- [ ] Provide user-friendly error messages without exposing system details
- [ ] Validate data integrity on read operations

## Production Security Recommendations

When transitioning from this MVP to a production system:

1. **Move to Server-Side Architecture:**

   - Replace localStorage with secure backend database (PostgreSQL, MongoDB)
   - Implement proper authentication (OAuth, JWT tokens, session management)
   - Use HTTPS for all communications

2. **Implement Encryption:**

   - Encrypt sensitive data at rest
   - Use TLS/SSL for data in transit
   - Hash passwords with bcrypt or Argon2
   - Implement field-level encryption for PII

3. **Add Security Headers:**

   - Content-Security-Policy (CSP)
   - X-Frame-Options
   - X-Content-Type-Options
   - Strict-Transport-Security (HSTS)

4. **Implement Comprehensive Logging & Monitoring:**

   - Audit logs for all data access and modifications
   - Real-time alerting for suspicious activities
   - Regular security log reviews

5. **Conduct Security Assessments:**
   - Regular penetration testing
   - Code security reviews
   - Dependency vulnerability scanning
   - PDPA compliance audits

## Task 2 Rubric Mapping

| Rubric Criteria           | Evidence in Document                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **OWASP Top 10 Coverage** | Three relevant items (A01 Access Control, A03 Injection/XSS, A04 Insecure Design) with detailed explanations |
| **Threat Analysis**       | Each OWASP item includes "Why Relevant" and "Risks in This System" sections                                  |
| **Mitigation Strategies** | Specific mitigation measures for MVP and production scenarios provided for each threat                       |
| **PDPA Data Flow**        | Comprehensive coverage of data collection, processing, storage, and sharing with PDPA considerations         |
| **Security Checklist**    | Five categories with 20+ specific actionable security measures                                               |
| **Compliance Awareness**  | Production recommendations and PDPA requirements clearly documented                                          |
