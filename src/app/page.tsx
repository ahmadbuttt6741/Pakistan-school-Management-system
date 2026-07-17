"use client";

import { useState, useEffect } from "react";
import LoginPage from "@/components/LoginPage";
import Dashboard from "@/components/Dashboard";
import Sidebar from "@/components/Sidebar";
import StudentsPage from "@/components/StudentsPage";
import TeachersPage from "@/components/TeachersPage";
import AttendancePage from "@/components/AttendancePage";
import FeesPage from "@/components/FeesPage";
import ExamsPage from "@/components/ExamsPage";
import SubjectsPage from "@/components/SubjectsPage";
import AnnouncementsPage from "@/components/AnnouncementsPage";
import ApiKeysPage from "@/components/ApiKeysPage";
import SettingsPage from "@/components/SettingsPage";

export type User = {
  id: number;
  username: string;
  role: string;
  fullName: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("sms_user");
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch {}
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem("sms_user", JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("sms_user");
    setActivePage("dashboard");
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <Dashboard user={user} />;
      case "students": return <StudentsPage />;
      case "teachers": return <TeachersPage />;
      case "attendance": return <AttendancePage />;
      case "fees": return <FeesPage />;
      case "exams": return <ExamsPage />;
      case "subjects": return <SubjectsPage />;
      case "announcements": return <AnnouncementsPage />;
      case "api-keys": return <ApiKeysPage />;
      case "settings": return <SettingsPage />;
      default: return <Dashboard user={user} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        user={user}
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <main className={`flex-1 overflow-y-auto transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">🇵🇰</span>
            <span className="text-sm font-medium">{user.fullName}</span>
            <span className="badge bg-green-100 text-green-800 capitalize">{user.role}</span>
          </div>
        </header>
        <div className="p-6">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
