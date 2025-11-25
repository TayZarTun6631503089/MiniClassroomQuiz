import React from "react";
import type { Question, QuestionType } from "../types";

interface QuestionEditorProps {
  question: Question;
  index: number;
  onChange: (question: Question) => void;
  onDelete: () => void;
}

const QuestionEditor: React.FC<QuestionEditorProps> = ({
  question,
  index,
  onChange,
  onDelete,
}) => {
  const handleTypeChange = (type: QuestionType) => {
    const updated: Question = {
      ...question,
      type,
      options: type === "MCQ" ? ["", "", "", ""] : undefined,
      correctOptionIndex: type === "MCQ" ? 0 : undefined,
      correctAnswer: type === "TF" ? "true" : undefined,
    };
    onChange(updated);
  };

  const handleOptionChange = (optionIndex: number, value: string) => {
    if (!question.options) return;
    const newOptions = [...question.options];
    newOptions[optionIndex] = value;
    onChange({ ...question, options: newOptions });
  };

  const addOption = () => {
    const newOptions = [...(question.options || []), ""];
    onChange({ ...question, options: newOptions });
  };

  const removeOption = (optionIndex: number) => {
    if (!question.options || question.options.length <= 2) return;
    const newOptions = question.options.filter((_, i) => i !== optionIndex);
    onChange({
      ...question,
      options: newOptions,
      correctOptionIndex:
        question.correctOptionIndex === optionIndex
          ? 0
          : (question.correctOptionIndex || 0) > optionIndex
          ? (question.correctOptionIndex || 0) - 1
          : question.correctOptionIndex,
    });
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-bold text-gray-900">
          Question {index + 1}
        </h4>
        <button
          onClick={onDelete}
          className="text-red-600 hover:text-red-800 font-medium"
          aria-label={`Delete question ${index + 1}`}
        >
          🗑️ Delete
        </button>
      </div>

      {/* Question Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Question Type
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => handleTypeChange("MCQ")}
            className={`px-4 py-2 rounded-lg font-medium ${
              question.type === "MCQ"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Multiple Choice
          </button>
          <button
            onClick={() => handleTypeChange("TF")}
            className={`px-4 py-2 rounded-lg font-medium ${
              question.type === "TF"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            True/False
          </button>
          <button
            onClick={() => handleTypeChange("SHORT")}
            className={`px-4 py-2 rounded-lg font-medium ${
              question.type === "SHORT"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Short Answer
          </button>
        </div>
      </div>

      {/* Question Text */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Question Text *
        </label>
        <textarea
          value={question.text}
          onChange={(e) => onChange({ ...question, text: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Enter your question..."
          required
        />
      </div>

      {/* MCQ Options */}
      {question.type === "MCQ" && question.options && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Options (select the correct one)
          </label>
          <div className="space-y-2">
            {question.options.map((option, optIdx) => (
              <div key={optIdx} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`correct-${question.id}`}
                  checked={question.correctOptionIndex === optIdx}
                  onChange={() =>
                    onChange({ ...question, correctOptionIndex: optIdx })
                  }
                  className="w-4 h-4 text-blue-600"
                />
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(optIdx, e.target.value)}
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={`Option ${optIdx + 1}`}
                  required
                />
                {question.options && question.options.length > 2 && (
                  <button
                    onClick={() => removeOption(optIdx)}
                    className="text-red-600 hover:text-red-800 px-2"
                    aria-label={`Remove option ${optIdx + 1}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={addOption}
            className="mt-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            + Add Option
          </button>
        </div>
      )}

      {/* True/False Selection */}
      {question.type === "TF" && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Correct Answer
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`correct-${question.id}`}
                checked={question.correctAnswer === "true"}
                onChange={() =>
                  onChange({ ...question, correctAnswer: "true" })
                }
                className="w-4 h-4 text-blue-600"
              />
              <span>True</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`correct-${question.id}`}
                checked={question.correctAnswer === "false"}
                onChange={() =>
                  onChange({ ...question, correctAnswer: "false" })
                }
                className="w-4 h-4 text-blue-600"
              />
              <span>False</span>
            </label>
          </div>
        </div>
      )}

      {/* Points */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Points *
        </label>
        <input
          type="number"
          value={question.points}
          onChange={(e) =>
            onChange({ ...question, points: parseInt(e.target.value) || 1 })
          }
          min="1"
          max="100"
          className="w-32 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>
    </div>
  );
};

export default QuestionEditor;
