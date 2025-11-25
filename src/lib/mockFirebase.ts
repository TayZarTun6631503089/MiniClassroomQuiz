// Mock Firebase implementation
// Simulates Firebase Authentication with localStorage

import { generateId } from "../utils/helpers";

const FIREBASE_KEYS = {
  AUTH_USERS: "mcqs_firebase_users",
  AUTH_SESSIONS: "mcqs_firebase_sessions",
};

export interface AuthUser {
  uid: string;
  email: string;
  password: string; // In real Firebase, this is hashed and not stored client-side
  displayName?: string;
  photoURL?: string;
  createdAt: string;
}

export interface FirebaseUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface AuthResponse {
  user: FirebaseUser;
  token: string;
}

/**
 * Simulate Firebase delay
 */
function delay(ms: number = Math.random() * 400 + 200): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Log Firebase calls
 */
function logFirebase(method: string, data?: any) {
  const timestamp = new Date().toISOString();
  console.log(
    `%c[Firebase Auth] ${method}`,
    "color: #f59e0b; font-weight: bold",
    timestamp,
    data || ""
  );
}

/**
 * Get all auth users
 */
function getAuthUsers(): AuthUser[] {
  const users = localStorage.getItem(FIREBASE_KEYS.AUTH_USERS);
  return users ? JSON.parse(users) : [];
}

/**
 * Save auth users
 */
function saveAuthUsers(users: AuthUser[]): void {
  localStorage.setItem(FIREBASE_KEYS.AUTH_USERS, JSON.stringify(users));
}

/**
 * Get current session
 */
function getCurrentSession(): { uid: string; token: string } | null {
  const session = localStorage.getItem(FIREBASE_KEYS.AUTH_SESSIONS);
  return session ? JSON.parse(session) : null;
}

/**
 * Save current session
 */
function saveSession(uid: string, token: string): void {
  localStorage.setItem(
    FIREBASE_KEYS.AUTH_SESSIONS,
    JSON.stringify({ uid, token })
  );
}

/**
 * Clear current session
 */
function clearSession(): void {
  localStorage.removeItem(FIREBASE_KEYS.AUTH_SESSIONS);
}

/**
 * Convert AuthUser to FirebaseUser (hide password)
 */
function toFirebaseUser(authUser: AuthUser): FirebaseUser {
  return {
    uid: authUser.uid,
    email: authUser.email,
    displayName: authUser.displayName || null,
    photoURL: authUser.photoURL || null,
  };
}

/**
 * Validate email format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Create user with email and password (Firebase-style)
 */
export async function createUserWithEmailAndPassword(
  email: string,
  password: string,
  displayName?: string
): Promise<AuthResponse> {
  logFirebase("createUserWithEmailAndPassword", { email, displayName });
  await delay();

  // Validate inputs
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  if (!isValidEmail(email)) {
    throw new Error("Invalid email format");
  }

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  }

  const users = getAuthUsers();

  // Check if email already exists
  if (users.some((u) => u.email === email)) {
    throw new Error("Email already in use");
  }

  // Create new auth user
  const newAuthUser: AuthUser = {
    uid: generateId("user"),
    email,
    password, // In real Firebase, this would be hashed on the server
    displayName: displayName || email.split("@")[0],
    createdAt: new Date().toISOString(),
  };

  users.push(newAuthUser);
  saveAuthUsers(users);

  // Generate token
  const token = generateId("token");
  saveSession(newAuthUser.uid, token);

  logFirebase("User created successfully", { uid: newAuthUser.uid });

  return {
    user: toFirebaseUser(newAuthUser),
    token,
  };
}

/**
 * Sign in with email and password (Firebase-style)
 */
export async function signInWithEmailAndPassword(
  email: string,
  password: string
): Promise<AuthResponse> {
  logFirebase("signInWithEmailAndPassword", { email });
  await delay();

  // Validate inputs
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const users = getAuthUsers();
  const authUser = users.find((u) => u.email === email);

  if (!authUser) {
    throw new Error("User not found");
  }

  if (authUser.password !== password) {
    throw new Error("Invalid password");
  }

  // Generate token
  const token = generateId("token");
  saveSession(authUser.uid, token);

  logFirebase("Sign in successful", { uid: authUser.uid });

  return {
    user: toFirebaseUser(authUser),
    token,
  };
}

/**
 * Sign out (Firebase-style)
 */
export async function signOut(): Promise<void> {
  logFirebase("signOut");
  await delay(100);
  clearSession();
}

/**
 * Get current user (Firebase-style)
 */
export function getCurrentFirebaseUser(): FirebaseUser | null {
  const session = getCurrentSession();
  if (!session) return null;

  const users = getAuthUsers();
  const authUser = users.find((u) => u.uid === session.uid);

  return authUser ? toFirebaseUser(authUser) : null;
}

/**
 * Update user profile
 */
export async function updateProfile(
  updates: Partial<Pick<AuthUser, "displayName" | "photoURL">>
): Promise<void> {
  logFirebase("updateProfile", updates);
  await delay();

  const session = getCurrentSession();
  if (!session) {
    throw new Error("No user signed in");
  }

  const users = getAuthUsers();
  const userIndex = users.findIndex((u) => u.uid === session.uid);

  if (userIndex === -1) {
    throw new Error("User not found");
  }

  users[userIndex] = {
    ...users[userIndex],
    ...updates,
  };

  saveAuthUsers(users);
  logFirebase("Profile updated", { uid: session.uid });
}

/**
 * Send password reset email (mock)
 */
export async function sendPasswordResetEmail(email: string): Promise<void> {
  logFirebase("sendPasswordResetEmail", { email });
  await delay();

  const users = getAuthUsers();
  const authUser = users.find((u) => u.email === email);

  if (!authUser) {
    // Firebase doesn't reveal if email exists for security
    // But we'll log it in our mock
    console.log("[Firebase Auth] Email not found, but returning success");
  }

  // In real Firebase, this would send an actual email
  console.log(`[Firebase Auth] Password reset email sent to ${email} (mock)`);
}

/**
 * Delete user account
 */
export async function deleteUser(): Promise<void> {
  logFirebase("deleteUser");
  await delay();

  const session = getCurrentSession();
  if (!session) {
    throw new Error("No user signed in");
  }

  const users = getAuthUsers();
  const filteredUsers = users.filter((u) => u.uid !== session.uid);

  saveAuthUsers(filteredUsers);
  clearSession();

  logFirebase("User deleted", { uid: session.uid });
}

/**
 * Initialize Firebase Auth (no pre-seeded accounts)
 */
export function initializeFirebaseAuth(): void {
  // Firebase auth is ready - users can sign up to create accounts
  console.log(
    "%c[Firebase Auth] Initialized - Ready for user registration",
    "color: #f59e0b; font-weight: bold"
  );
}
