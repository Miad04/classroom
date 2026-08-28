import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onToggleSidebar: () => void;
}

function Header({ onToggleSidebar }: HeaderProps) {
  const { user, isAdmin, isTeacher, isScheduler, isStudent, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getRoleLabel = () => {
    if (isAdmin) return { label: "Admin", cls: "bg-purple-500 text-white" };
    if (isTeacher) return { label: "Teacher", cls: "bg-amber-500 text-white" };
    if (isScheduler) return { label: "Scheduler", cls: "bg-indigo-500 text-white" };
    if (isStudent) return { label: "Student", cls: "bg-emerald-500 text-white" };
    return { label: "User", cls: "bg-gray-500 text-white" };
  };

  const role = getRoleLabel();

  return (
    <header className="header">
      {/* Left — hamburger + brand */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-white/10 transition md:hidden"
          aria-label="Toggle sidebar"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Desktop hamburger (decorative, non-functional — just matches template style) */}
        <span className="hidden md:inline text-gray-400 select-none">☰</span>

        <span className="text-base font-bold text-blue-400 tracking-tight">Classroom</span>
      </div>

      {/* Right — user info + logout */}
      <div className="flex items-center gap-3">
        {user && (
          <>
            <span className="text-sm text-gray-300 hidden sm:inline">
              Xin chào,{" "}
              <span className="font-semibold text-white">{user.username}</span>
            </span>
            <span className={`text-xs px-2.5 py-0.5 rounded font-bold ${role.cls}`}>
              {role.label}
            </span>
          </>
        )}

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-gray-300 hover:text-red-400 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
