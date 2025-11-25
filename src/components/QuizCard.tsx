import React from "react";
import type { Quiz, Submission } from "../types";
import {
  formatDate,
  getTimeRemaining,
  getQuizStatus,
  isQuizActive,
} from "../utils/helpers";

interface QuizCardProps {
  quiz: Quiz;
  submission?: Submission;
  isStudent: boolean;
  onStart?: () => void;
  onViewResults?: () => void;
  onEdit?: () => void;
  onViewSubmissions?: () => void;
  onTogglePublish?: () => void;
  onDelete?: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({
  quiz,
  submission,
  isStudent,
  onStart,
  onViewResults,
  onEdit,
  onViewSubmissions,
  onTogglePublish,
  onDelete,
}) => {
  const status = getQuizStatus(quiz.startAt, quiz.endAt);
  const isActive = isQuizActive(quiz.startAt, quiz.endAt);

  const getStatusBadge = () => {
    if (!quiz.published && !isStudent) {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-gray-200 text-gray-700 rounded">
          Draft
        </span>
      );
    }

    if (submission) {
      if (submission.finalScore !== undefined) {
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded">
            ✓ Graded
          </span>
        );
      }
      return (
        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
          ⏳ Pending
        </span>
      );
    }

    if (status === "active") {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
          🔵 Active
        </span>
      );
    }

    if (status === "upcoming") {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded">
          🔒 Upcoming
        </span>
      );
    }

    if (status === "expired") {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
          Expired
        </span>
      );
    }

    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-gray-900 flex-1">{quiz.title}</h3>
        {getStatusBadge()}
      </div>

      {quiz.description && (
        <p className="text-sm text-gray-600 mb-4">{quiz.description}</p>
      )}

      <div className="space-y-2 text-sm text-gray-700">
        {!isStudent && (
          <div className="flex items-center gap-2">
            <span className="font-medium">Teacher:</span>
            <span>{quiz.teacherName || "Unknown"}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="font-medium">⏱️ Duration:</span>
          <span>{quiz.durationMinutes} minutes</span>
        </div>

        {quiz.startAt && (
          <div className="flex items-center gap-2">
            <span className="font-medium">📅 Start:</span>
            <span>{formatDate(quiz.startAt, true)}</span>
          </div>
        )}

        {quiz.endAt && (
          <div className="flex items-center gap-2">
            <span className="font-medium">📅 End:</span>
            <span>{formatDate(quiz.endAt, true)}</span>
            {isActive && status === "active" && (
              <span className="text-orange-600 font-medium">
                ({getTimeRemaining(quiz.endAt)} left)
              </span>
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="font-medium">Points:</span>
          <span>
            {quiz.totalPoints ||
              quiz.questions.reduce((sum, q) => sum + q.points, 0)}
          </span>
        </div>

        {submission && submission.finalScore !== undefined && (
          <div className="flex items-center gap-2">
            <span className="font-medium">Your Score:</span>
            <span className="text-lg font-bold text-blue-600">
              {submission.finalScore}/{submission.maxScore} (
              {Math.round((submission.finalScore / submission.maxScore) * 100)}
              %)
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2 flex-wrap">
        {isStudent && (
          <>
            {!submission && isActive && quiz.published && onStart && (
              <button
                onClick={onStart}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                📝 Start Quiz
              </button>
            )}

            {submission &&
              submission.finalScore !== undefined &&
              onViewResults && (
                <button
                  onClick={onViewResults}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  👁️ View Results
                </button>
              )}

            {submission && submission.finalScore === undefined && (
              <div className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm">
                Awaiting teacher grading...
              </div>
            )}

            {!isActive && status === "upcoming" && (
              <div className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm">
                Opens {quiz.startAt && formatDate(quiz.startAt)}
              </div>
            )}

            {!isActive && status === "expired" && (
              <div className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm">
                Quiz has ended
              </div>
            )}
          </>
        )}

        {!isStudent && (
          <>
            {onEdit && (
              <button
                onClick={onEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                ✏️ Edit
              </button>
            )}

            {onViewSubmissions && quiz.published && (
              <button
                onClick={onViewSubmissions}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                📊 View Submissions
              </button>
            )}

            {onTogglePublish && (
              <button
                onClick={onTogglePublish}
                className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                  quiz.published
                    ? "bg-yellow-500 text-white hover:bg-yellow-600"
                    : "bg-purple-600 text-white hover:bg-purple-700"
                }`}
              >
                {quiz.published ? "📥 Unpublish" : "📤 Publish"}
              </button>
            )}

            {onDelete && (
              <button
                onClick={onDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                🗑️ Delete
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
