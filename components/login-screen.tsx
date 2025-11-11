
"use client"

import { useState } from "react";
import { createAnonymousUser } from "@/lib/storage";
import { playSoundEffect } from "@/lib/sound-effects";

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!name.trim() || !grade.trim()) {
      setError("Please enter your name and grade.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await createAnonymousUser(name, grade);
      playSoundEffect("success");
      onLoginSuccess();
    } catch (err) {
      setError("Could not create a profile. Please try again.");
      console.error("Anonymous login failed", err);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-lg flex items-center justify-center z-50 p-6">
      <div className="w-full max-w-md bg-gradient-to-br from-purple-900/50 to-blue-900/50 border-2 border-purple-400 rounded-2xl p-8 text-center shadow-2xl shadow-purple-500/20">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome to Starfall!</h1>
        <p className="text-gray-300 mb-6">Tell us who you are to save your progress.</p>
        
        <div className="space-y-4 mb-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full px-4 py-3 bg-black/50 border-2 border-purple-400 rounded-lg text-white text-lg text-center font-bold focus:outline-none focus:border-purple-300 transition"
            disabled={isLoading}
          />
          <input
            type="text"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="Enter your grade"
            className="w-full px-4 py-3 bg-black/50 border-2 border-purple-400 rounded-lg text-white text-lg text-center font-bold focus:outline-none focus:border-purple-300 transition"
            disabled={isLoading}
          />
        </div>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <button
          onClick={handleLogin}
          disabled={isLoading}
          className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-wait text-white font-bold text-xl rounded-full transition-all transform hover:scale-105 shadow-lg shadow-blue-500/50"
        >
          {isLoading ? "Loading..." : "Start Learning"}
        </button>
      </div>
    </div>
  );
}
