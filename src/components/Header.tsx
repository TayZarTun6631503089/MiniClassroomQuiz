import React from "react";
import type { User } from "../types";

interface HeaderProps {
  currentUser: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, onLogout }) => {
  const getRoleIcon = (role: User["role"]) => {
    return role === "TEACHER" ? "👨‍🏫" : "🎓";
  };

  const getRoleColor = (role: User["role"]) => {
    return role === "TEACHER"
      ? "bg-purple-100 text-purple-800"
      : "bg-blue-100 text-blue-800";
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="text-2xl">📚</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Mini Classroom Quiz
              </h1>
              {currentUser && (
                <p className="text-xs text-gray-500">
                  {currentUser.role === "TEACHER"
                    ? "Teacher Console"
                    : "Student Dashboard"}
                </p>
              )}
            </div>
          </div>

          {/* User Info & Logout */}
          {currentUser && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">
                  {getRoleIcon(currentUser.role)}
                </span>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {currentUser.role === "STUDENT" && currentUser.studentId
                      ? `ID: ${currentUser.studentId}`
                      : currentUser.role}
                  </p>
                </div>
              </div>

              <span
                className={`px-2 py-1 rounded text-xs font-medium ${getRoleColor(
                  currentUser.role
                )}`}
              >
                {currentUser.role}
              </span>

              <button
                onClick={onLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
