import React, { useState, useEffect } from "react";
import type { User } from "../types";
import { getUsers, setCurrentUser } from "../lib/mockApi";

interface LoginSimProps {
  onLogin: (user: User) => void;
}

const LoginSim: React.FC<LoginSimProps> = ({ onLogin }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const allUsers = await getUsers();
      setUsers(allUsers);
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!selectedUserId) {
      alert("Please select a user");
      return;
    }

    const user = users.find((u) => u.id === selectedUserId);
    if (user) {
      await setCurrentUser(user);
      onLogin(user);
    }
  };

  const getRoleIcon = (role: User["role"]) => {
    return role === "TEACHER" ? "👨‍🏫" : "🎓";
  };

  const getRoleColor = (role: User["role"]) => {
    return role === "TEACHER"
      ? "bg-purple-100 text-purple-800"
      : "bg-blue-100 text-blue-800";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const students = users.filter((u) => u.role === "STUDENT");
  const teachers = users.filter((u) => u.role === "TEACHER");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📚</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mini Classroom Quiz
          </h1>
          <p className="text-gray-600">Select your account to continue</p>
          <p className="text-xs text-gray-500 mt-2">
            (Demo Mode - No Password Required)
          </p>
        </div>

        <div className="space-y-6">
          {/* Teachers */}
          {teachers.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Teachers
              </h3>
              <div className="space-y-2">
                {teachers.map((user) => (
                  <label
                    key={user.id}
                    className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedUserId === user.id
                        ? "border-purple-500 bg-purple-50"
                        : "border-gray-200 hover:border-purple-300 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="user"
                      value={user.id}
                      checked={selectedUserId === user.id}
                      onChange={(e) => setSelectedUserId(e.target.value)}
                      className="w-4 h-4 text-purple-600"
                    />
                    <span className="text-2xl">{getRoleIcon(user.role)}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getRoleColor(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Students */}
          {students.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Students
              </h3>
              <div className="space-y-2">
                {students.map((user) => (
                  <label
                    key={user.id}
                    className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedUserId === user.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="user"
                      value={user.id}
                      checked={selectedUserId === user.id}
                      onChange={(e) => setSelectedUserId(e.target.value)}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-2xl">{getRoleIcon(user.role)}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">
                        ID: {user.studentId}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getRoleColor(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={!selectedUserId}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSim;
