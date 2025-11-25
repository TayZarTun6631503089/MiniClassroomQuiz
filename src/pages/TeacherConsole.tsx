import React, { useState, useEffect } from "react";
import type { User, Quiz, Question } from "../types";
import {
  getQuizzesByTeacher,
  createQuiz,
  updateQuiz,
  deleteQuiz,
} from "../lib/mockApi";
import { generateId } from "../utils/helpers";
import QuizCard from "../components/QuizCard";
import QuestionEditor from "../components/QuestionEditor";

interface TeacherConsoleProps {
  currentUser: User;
  onShowToast: (message: string, type: "success" | "error" | "info") => void;
}

const TeacherConsole: React.FC<TeacherConsoleProps> = ({
  currentUser,
  onShowToast,
}) => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [creatingQuiz, setCreatingQuiz] = useState(false);
  const [newQuiz, setNewQuiz] = useState<Partial<Quiz>>({
    title: "",
    description: "",
    durationMinutes: 30,
    published: false,
    questions: [],
  });

  useEffect(() => {
    loadQuizzes();
  }, [currentUser.id]);

  const loadQuizzes = async () => {
    try {
      const data = await getQuizzesByTeacher(currentUser.id);
      setQuizzes(data);
    } catch (error) {
      console.error("Failed to load quizzes:", error);
      onShowToast("Failed to load quizzes", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateQuiz = async () => {
    if (
      !newQuiz.title ||
      !newQuiz.questions ||
      newQuiz.questions.length === 0
    ) {
      onShowToast("Please add a title and at least one question", "error");
      return;
    }

    try {
      await createQuiz({
        ...(newQuiz as Omit<Quiz, "id" | "createdAt" | "updatedAt">),
        teacherId: currentUser.id,
      });
      onShowToast("Quiz created successfully!", "success");
      setCreatingQuiz(false);
      setNewQuiz({
        title: "",
        description: "",
        durationMinutes: 30,
        published: false,
        questions: [],
      });
      loadQuizzes();
    } catch (error) {
      onShowToast("Failed to create quiz", "error");
    }
  };

  const handleTogglePublish = async (quiz: Quiz) => {
    try {
      await updateQuiz(quiz.id, { published: !quiz.published });
      onShowToast(
        `Quiz ${quiz.published ? "unpublished" : "published"}!`,
        "success"
      );
      loadQuizzes();
    } catch (error) {
      onShowToast("Failed to update quiz", "error");
    }
  };

  const handleDeleteQuiz = async (quiz: Quiz) => {
    if (!window.confirm(`Delete "${quiz.title}"? This cannot be undone.`)) {
      return;
    }

    try {
      await deleteQuiz(quiz.id);
      onShowToast("Quiz deleted", "success");
      loadQuizzes();
    } catch (error) {
      onShowToast("Failed to delete quiz", "error");
    }
  };

  const addQuestion = () => {
    const newQuestion: Question = {
      id: generateId("q"),
      text: "",
      type: "MCQ",
      options: ["", "", "", ""],
      correctOptionIndex: 0,
      points: 1,
      order: (newQuiz.questions?.length || 0) + 1,
    };
    setNewQuiz((prev) => ({
      ...prev,
      questions: [...(prev.questions || []), newQuestion],
    }));
  };

  const updateQuestion = (index: number, updated: Question) => {
    setNewQuiz((prev) => ({
      ...prev,
      questions: prev.questions?.map((q, i) => (i === index ? updated : q)),
    }));
  };

  const deleteQuestion = (index: number) => {
    setNewQuiz((prev) => ({
      ...prev,
      questions: prev.questions?.filter((_, i) => i !== index),
    }));
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (creatingQuiz) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Create New Quiz</h2>
          <button
            onClick={() => setCreatingQuiz(false)}
            className="text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title *
            </label>
            <input
              type="text"
              value={newQuiz.title}
              onChange={(e) =>
                setNewQuiz((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="Quiz title..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={newQuiz.description}
              onChange={(e) =>
                setNewQuiz((prev) => ({ ...prev, description: e.target.value }))
              }
              className="w-full p-3 border border-gray-300 rounded-lg"
              rows={3}
              placeholder="Optional description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration (minutes) *
            </label>
            <input
              type="number"
              value={newQuiz.durationMinutes}
              onChange={(e) =>
                setNewQuiz((prev) => ({
                  ...prev,
                  durationMinutes: parseInt(e.target.value) || 30,
                }))
              }
              className="w-32 p-3 border border-gray-300 rounded-lg"
              min="5"
              max="180"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Questions</h3>
            <div className="space-y-4">
              {newQuiz.questions?.map((question, idx) => (
                <QuestionEditor
                  key={question.id}
                  question={question}
                  index={idx}
                  onChange={(updated) => updateQuestion(idx, updated)}
                  onDelete={() => deleteQuestion(idx)}
                />
              ))}
            </div>
            <button
              onClick={addQuestion}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Add Question
            </button>
          </div>

          <div className="flex justify-end gap-4">
            <button
              onClick={() => setCreatingQuiz(false)}
              className="px-6 py-2 text-gray-700 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateQuiz}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">My Quizzes</h2>
          <button
            onClick={() => setCreatingQuiz(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            + Create New Quiz
          </button>
        </div>

        {quizzes.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">
              No quizzes yet. Create your first quiz!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                isStudent={false}
                onTogglePublish={() => handleTogglePublish(quiz)}
                onDelete={() => handleDeleteQuiz(quiz)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherConsole;
