"use client";
import type { User } from "@/app/page";

const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "📊", roles: ["admin", "teacher", "student", "parent"] },
  { id: "students", label: "Students", icon: "👨‍🎓", roles: ["admin", "teacher"] },
  { id: "teachers", label: "Teachers", icon: "👩‍🏫", roles: ["admin"] },
  { id: "attendance", label: "Attendance", icon: "✅", roles: ["admin", "teacher"] },
  { id: "fees", label: "Fee Management", icon: "💰", roles: ["admin", "parent"] },
  { id: "exams", label: "Examinations", icon: "📝", roles: ["admin", "teacher", "student", "parent"] },
  { id: "subjects", label: "Subjects", icon: "📚", roles: ["admin", "teacher"] },
  { id: "announcements", label: "Announcements", icon: "📢", roles: ["admin", "teacher", "student", "parent"] },
  { id: "api-keys", label: "API Keys", icon: "🔑", roles: ["admin"] },
  { id: "settings", label: "Settings", icon: "⚙️", roles: ["admin"] },
];

interface SidebarProps {
  user: User;
  activePage: string;
  setActivePage: (page: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({ user, activePage, setActivePage, onLogout, isOpen }: SidebarProps) {
  const filteredMenu = MENU_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-900 text-white transition-all duration-300 z-20 flex flex-col ${isOpen ? "w-64" : "w-16"}`}>
      {/* Logo */}
      <div className={`p-4 border-b border-green-700 ${isOpen ? "" : "px-3"}`}>
        {isOpen ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl">🏫</div>
            <div>
              <h1 className="font-bold text-sm leading-tight">Pakistan School</h1>
              <p className="text-green-300 text-xs">Management System</p>
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl mx-auto">🏫</div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 overflow-y-auto">
        <div className="space-y-1">
          {filteredMenu.map(item => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full sidebar-link ${activePage === item.id ? "active bg-white/15" : "text-green-200 hover:text-white"} ${isOpen ? "" : "justify-center px-2"}`}
              title={item.label}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {isOpen && <span>{item.label}</span>}
            </button>
          ))}
        </div>
      </nav>

      {/* User Info & Logout */}
      <div className={`p-4 border-t border-green-700 ${isOpen ? "" : "px-2"}`}>
        {isOpen ? (
          <>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                {user.fullName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.fullName}</p>
                <p className="text-xs text-green-300 capitalize">{user.role}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-200 text-sm transition-colors"
            >
              <span>🚪</span> Logout
            </button>
          </>
        ) : (
          <button
            onClick={onLogout}
            className="w-full flex justify-center p-2 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-200 transition-colors"
            title="Logout"
          >
            🚪
          </button>
        )}
      </div>
    </aside>
  );
}
