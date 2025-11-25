import React from "react";
import type { Submission } from "../types";
import { calculatePercentage, formatDate } from "../utils/helpers";

interface ResultsCardProps {
  submission: Submission;
  questions: Array<{
    id: string;
    text: string;
    type: "MCQ" | "TF" | "SHORT";
    points: number;
    options?: string[];
    correctOptionIndex?: number;
    correctAnswer?: string;
  }>;
}

const ResultsCard: React.FC<ResultsCardProps> = ({ submission, questions }) => {
  const percentage = calculatePercentage(
    submission.finalScore || 0,
    submission.maxScore
  );

  const getScoreColor = (pct: number) => {
    if (pct >= 90) return "text-green-600";
    if (pct >= 80) return "text-green-500";
    if (pct >= 70) return "text-yellow-600";
    if (pct >= 60) return "text-orange-500";
    return "text-red-500";
  };

  const getAnswerDisplay = (
    question: (typeof questions)[0],
    studentAnswer: string
  ) => {
    if (question.type === "MCQ" && question.options) {
      const index = parseInt(studentAnswer);
      return question.options[index] || studentAnswer;
    }
    if (question.type === "TF") {
      return studentAnswer === "true" ? "True" : "False";
    }
    return studentAnswer;
  };

  const isCorrect = (
    question: (typeof questions)[0],
    studentAnswer: string
  ) => {
    if (question.type === "MCQ") {
      return studentAnswer === question.correctOptionIndex?.toString();
    }
    if (question.type === "TF") {
      return (
        studentAnswer.toLowerCase() === question.correctAnswer?.toLowerCase()
      );
    }
    return null; // SHORT answers need manual grading
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Quiz Results</h2>

      {/* Score Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600 mb-1">Final Score</p>
            <p className={`text-4xl font-bold ${getScoreColor(percentage)}`}>
              {submission.finalScore}/{submission.maxScore}
            </p>
            <p className={`text-xl font-medium ${getScoreColor(percentage)}`}>
              {percentage}%
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-600">Submitted</p>
            <p className="text-sm font-medium text-gray-900">
              {formatDate(submission.submittedAt, true)}
            </p>
            {submission.gradedAt && (
              <>
                <p className="text-sm text-gray-600 mt-2">Graded</p>
                <p className="text-sm font-medium text-gray-900">
                  {formatDate(submission.gradedAt, true)}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="bg-white rounded p-3">
            <p className="text-xs text-gray-600">Auto-Graded</p>
            <p className="text-lg font-bold text-blue-600">
              {submission.autoScore} pts
            </p>
          </div>
          {submission.manualScore !== undefined && (
            <div className="bg-white rounded p-3">
              <p className="text-xs text-gray-600">Manual-Graded</p>
              <p className="text-lg font-bold text-purple-600">
                {submission.manualScore} pts
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Question-by-Question Results */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Question Breakdown</h3>

        {questions.map((question, idx) => {
          const studentAnswer = submission.answers.find(
            (a) => a.questionId === question.id
          );
          const correct = studentAnswer
            ? isCorrect(question, studentAnswer.answer)
            : null;

          return (
            <div
              key={question.id}
              className={`border rounded-lg p-4 ${
                correct === true
                  ? "border-green-300 bg-green-50"
                  : correct === false
                  ? "border-red-300 bg-red-50"
                  : "border-gray-300 bg-gray-50"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900">
                  Question {idx + 1} ({question.points} pts)
                </h4>
                {correct === true && (
                  <span className="text-green-600 font-bold">✓ Correct</span>
                )}
                {correct === false && (
                  <span className="text-red-600 font-bold">✗ Incorrect</span>
                )}
                {correct === null && question.type === "SHORT" && (
                  <span className="text-gray-600 font-medium">
                    Manual Grading
                  </span>
                )}
              </div>

              <p className="text-gray-800 mb-3">{question.text}</p>

              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Your Answer:
                  </p>
                  <p
                    className={`text-sm p-2 rounded ${
                      correct === true
                        ? "bg-green-100 text-green-900"
                        : correct === false
                        ? "bg-red-100 text-red-900"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    {studentAnswer
                      ? getAnswerDisplay(question, studentAnswer.answer)
                      : "No answer"}
                  </p>
                </div>

                {correct === false &&
                  (question.type === "MCQ" || question.type === "TF") && (
                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Correct Answer:
                      </p>
                      <p className="text-sm p-2 rounded bg-green-100 text-green-900">
                        {question.type === "MCQ" &&
                        question.options &&
                        question.correctOptionIndex !== undefined
                          ? question.options[question.correctOptionIndex]
                          : question.correctAnswer === "true"
                          ? "True"
                          : "False"}
                      </p>
                    </div>
                  )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResultsCard;
