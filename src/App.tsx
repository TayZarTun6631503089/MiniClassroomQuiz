import { useState, useEffect } from "react";
import type { User, Toast as ToastType } from "./types";
import {
  logout,
  initializeData,
  getUserByEmail,
  createUser,
  setCurrentUser,
} from "./lib/mockApi";
import {
  getCurrentFirebaseUser,
  initializeFirebaseAuth,
  signOut,
} from "./lib/mockFirebase";
import type { FirebaseUser } from "./lib/mockFirebase";
import { generateId } from "./utils/helpers";
import Header from "./components/Header";
import Toast from "./components/Toast";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import type { SignUpData } from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import TeacherConsole from "./pages/TeacherConsole";

type AuthView = "signin" | "signup";

function App() {
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [authView, setAuthView] = useState<AuthView>("signin");
  const [toasts, setToasts] = useState<ToastType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize both systems
    initializeData();
    initializeFirebaseAuth();

    // Check for existing Firebase session
    const firebaseUser = getCurrentFirebaseUser();
    if (firebaseUser && firebaseUser.email) {
      // Try to load the corresponding User
      loadUserFromFirebase(firebaseUser.email);
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserFromFirebase = async (email: string) => {
    try {
      const user = await getUserByEmail(email);
      if (user) {
        setCurrentUserState(user);
      } else {
        // Firebase user exists but no User record - sign out
        await signOut();
      }
    } catch (error) {
      console.error("Failed to load user:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignInSuccess = async (firebaseUser: FirebaseUser) => {
    if (!firebaseUser.email) {
      showToast("Invalid user data", "error");
      return;
    }

    try {
      // Find or create the User record
      let user = await getUserByEmail(firebaseUser.email);

      if (!user) {
        // Create a basic user record if it doesn't exist
        // Default to STUDENT role for existing Firebase accounts
        user = await createUser({
          name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
          email: firebaseUser.email,
          role: "STUDENT",
          studentId: generateId("S"),
        });
      }

      await setCurrentUser(user);
      setCurrentUserState(user);
      showToast(`Welcome back, ${user.name}!`, "success");
    } catch (error: any) {
      showToast(error.message || "Failed to complete sign in", "error");
    }
  };

  const handleSignUpSuccess = async (
    firebaseUser: FirebaseUser,
    signUpData: SignUpData
  ) => {
    if (!firebaseUser.email) {
      showToast("Invalid user data", "error");
      return;
    }

    try {
      // Create the User record
      const user = await createUser({
        name: firebaseUser.displayName || firebaseUser.email.split("@")[0],
        email: firebaseUser.email,
        role: signUpData.role,
        studentId:
          signUpData.role === "STUDENT"
            ? signUpData.studentId || generateId("S")
            : undefined,
      });

      await setCurrentUser(user);
      setCurrentUserState(user);
      showToast(`Welcome, ${user.name}!`, "success");
    } catch (error: any) {
      showToast(error.message || "Failed to complete sign up", "error");
      // If user creation fails, sign out from Firebase
      await signOut();
    }
  };

  const handleLogout = async () => {
    await logout();
    await signOut();
    setCurrentUserState(null);
    showToast("Logged out successfully", "info");
  };

  const showToast = (message: string, type: ToastType["type"] = "info") => {
    const newToast: ToastType = {
      id: generateId("toast"),
      message,
      type,
      duration: 3000,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <>
        {authView === "signin" ? (
          <SignIn
            onSuccess={handleSignInSuccess}
            onSwitchToSignUp={() => setAuthView("signup")}
          />
        ) : (
          <SignUp
            onSuccess={handleSignUpSuccess}
            onSwitchToSignIn={() => setAuthView("signin")}
          />
        )}
        <Toast toasts={toasts} onRemove={removeToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentUser={currentUser} onLogout={handleLogout} />

      <main>
        {currentUser.role === "STUDENT" ? (
          <Dashboard currentUser={currentUser} onShowToast={showToast} />
        ) : (
          <TeacherConsole currentUser={currentUser} onShowToast={showToast} />
        )}
      </main>

      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
