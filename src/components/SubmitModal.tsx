import React, { useState, useEffect, useRef } from "react";
import type { Quiz, Answer } from "../types";
import { formatTimeRemaining } from "../utils/helpers";

interface SubmitModalProps {
  quiz: Quiz;
  onSubmit: (answers: Answer[]) => void;
  onCancel: () => void;
}

const SubmitModal: React.FC<SubmitModalProps> = ({
  quiz,
  onSubmit,
  onCancel,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState(quiz.durationMinutes * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Start countdown timer
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleAutoSubmit = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const answerList: Answer[] = quiz.questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] || "",
    }));

    onSubmit(answerList);
  };

  const handleManualSubmit = () => {
    if (isSubmitting) return;

    // Check if all questions are answered
    const unanswered = quiz.questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      const proceed = window.confirm(
        `You have ${unanswered.length} unanswered question(s). Submit anyway?`
      );
      if (!proceed) return;
    }

    setIsSubmitting(true);

    const answerList: Answer[] = quiz.questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] || "",
    }));

    onSubmit(answerList);
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const getTimerColor = () => {
    if (timeRemaining > 300) return "text-green-600"; // > 5 min
    if (timeRemaining > 60) return "text-yellow-600"; // > 1 min
    return "text-red-600 animate-pulse"; // < 1 min
  };

  const progress =
    ((quiz.durationMinutes * 60 - timeRemaining) /
      (quiz.durationMinutes * 60)) *
    100;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-title"
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h2 id="quiz-title" className="text-2xl font-bold text-gray-900">
                {quiz.title}
              </h2>
              {quiz.description && (
                <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
              )}
            </div>

            <div className="text-right">
              <p className="text-sm text-gray-600">Time Remaining</p>
              <p
                className={`text-3xl font-bold ${getTimerColor()}`}
                aria-live="polite"
              >
                {formatTimeRemaining(timeRemaining)}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {quiz.questions.map((question, idx) => (
            <div
              key={question.id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-gray-900">Question {idx + 1}</h3>
                <span className="text-sm text-gray-600">
                  {question.points} pts
                </span>
              </div>

              <p className="text-gray-800 mb-4">{question.text}</p>

              {question.type === "MCQ" && question.options && (
                <div className="space-y-2">
                  {question.options.map((option, optIdx) => (
                    <label
                      key={optIdx}
                      className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-white transition-colors"
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={optIdx.toString()}
                        checked={answers[question.id] === optIdx.toString()}
                        onChange={(e) =>
                          handleAnswerChange(question.id, e.target.value)
                        }
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="flex-1">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {question.type === "TF" && (
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-white transition-colors">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value="true"
                      checked={answers[question.id] === "true"}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="flex-1">True</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-white transition-colors">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value="false"
                      checked={answers[question.id] === "false"}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="flex-1">False</span>
                  </label>
                </div>
              )}

              {question.type === "SHORT" && (
                <textarea
                  value={answers[question.id] || ""}
                  onChange={(e) =>
                    handleAnswerChange(question.id, e.target.value)
                  }
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[100px]"
                  placeholder="Type your answer here..."
                  aria-label={`Answer for question ${idx + 1}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <button
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium disabled:opacity-50"
            >
              Cancel
            </button>

            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-600">
                Answered:{" "}
                {Object.keys(answers).filter((k) => answers[k]).length}/
                {quiz.questions.length}
              </p>

              <button
                onClick={handleManualSubmit}
                disabled={isSubmitting}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit Quiz"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitModal;
