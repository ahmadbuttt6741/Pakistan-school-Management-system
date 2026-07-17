"use client";
import { useState } from "react";
import type { User } from "@/app/page";

const CREDENTIALS = [
  { role: "Admin", username: "admin", password: "Admin@123" },
  { role: "Teacher", username: "teacher1", password: "Teacher@123" },
  { role: "Student", username: "student1", password: "Student@123" },
  { role: "Parent", username: "parent1", password: "Parent@123" },
];

export default function LoginPage({ onLogin }: { onLogin: (u: User) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        setError("Invalid username or password");
        setLoading(false);
        return;
      }
      const user = await res.json();
      onLogin(user);
    } catch {
      setError("Connection error. Please try again.");
    }
    setLoading(false);
  };

  const fillCredentials = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError("");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-800 via-green-700 to-green-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
          <div className="absolute bottom-20 right-20 w-60 h-60 border-4 border-white rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white rounded-full" />
        </div>
        <div className="relative z-10 text-center">
          <div className="text-7xl mb-6">🏫</div>
          <h1 className="text-4xl font-bold mb-4">Pakistan School<br/>Management System</h1>
          <p className="text-xl text-green-200 mb-2">پاکستان سکول مینجمنٹ سسٹم</p>
          <p className="text-green-300 mt-6 max-w-md leading-relaxed">
            Complete digital solution for Pakistani educational institutions.
            FBISE & BISE compatible. Managing students, teachers, fees, examinations and more.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            {["FBISE", "BISE Lahore", "BISE Karachi", "BISE Rawalpindi"].map(b => (
              <span key={b} className="px-3 py-1 bg-white/10 rounded-full text-xs">{b}</span>
            ))}
          </div>
          <div className="mt-6 text-5xl">🇵🇰</div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🏫</div>
            <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-500 mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="input-field"
                placeholder="Enter username"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="input-field"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 text-sm"
            >
              {loading ? "Signing in..." : "Sign In 🔐"}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              🔑 Demo Login Credentials
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {CREDENTIALS.map(c => (
                <button
                  key={c.role}
                  onClick={() => fillCredentials(c.username, c.password)}
                  className="text-left p-3 rounded-lg border border-gray-200 hover:border-green-400 hover:bg-green-50 transition-all text-xs group"
                >
                  <div className="font-semibold text-gray-800 group-hover:text-green-700">{c.role}</div>
                  <div className="text-gray-500">{c.username} / {c.password}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
