import React, { useState, useEffect } from "react";
import type { User, Quiz, Submission } from "../types";
import {
  getPublishedQuizzes,
  getSubmissionsByStudent,
  createSubmission,
} from "../lib/mockApi";
import QuizCard from "../components/QuizCard";
import SubmitModal from "../components/SubmitModal";
import ResultsCard from "../components/ResultsCard";

interface DashboardProps {
  currentUser: User;
  onShowToast: (message: string, type: "success" | "error" | "info") => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser, onShowToast }) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [viewingResults, setViewingResults] = useState<{
    quiz: Quiz;
    submission: Submission;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [currentUser.id]);

  const loadData = async () => {
    try {
      const [quizzesData, submissionsData] = await Promise.all([
        getPublishedQuizzes(),
        getSubmissionsByStudent(currentUser.id),
      ]);
      setQuizzes(quizzesData);
      setSubmissions(submissionsData);
    } catch (error) {
      console.error("Failed to load data:", error);
      onShowToast("Failed to load quizzes", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
  };

  const handleSubmitQuiz = async (answers: any[]) => {
    if (!activeQuiz) return;

    try {
      await createSubmission(activeQuiz.id, currentUser.id, answers);
      onShowToast("Quiz submitted successfully!", "success");
      setActiveQuiz(null);
      loadData();
    } catch (error: any) {
      onShowToast(error.message || "Failed to submit quiz", "error");
      setActiveQuiz(null);
    }
  };

  const handleViewResults = (quiz: Quiz) => {
    const submission = submissions.find((s) => s.quizId === quiz.id);
    if (submission) {
      setViewingResults({ quiz, submission });
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (viewingResults) {
    return (
      <div className="p-8">
        <button
          onClick={() => setViewingResults(null)}
          className="mb-4 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Dashboard
        </button>
        <ResultsCard
          submission={viewingResults.submission}
          questions={viewingResults.quiz.questions}
        />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Available Quizzes
        </h2>

        {quizzes.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No quizzes available at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => {
              const submission = submissions.find((s) => s.quizId === quiz.id);
              return (
                <QuizCard
                  key={quiz.id}
                  quiz={quiz}
                  submission={submission}
                  isStudent={true}
                  onStart={() => handleStartQuiz(quiz)}
                  onViewResults={() => handleViewResults(quiz)}
                />
              );
            })}
          </div>
        )}
      </div>

      {activeQuiz && (
        <SubmitModal
          quiz={activeQuiz}
          onSubmit={handleSubmitQuiz}
          onCancel={() => setActiveQuiz(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;
