import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

interface SidebarProps {
  className?: string;
  onLinkClick?: () => void;
}

function Sidebar({ className = "", onLinkClick }: SidebarProps) {
  const { isAdmin, isTeacher, isScheduler, isStudent } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "active" : "";

  return (
    <aside className={`sidebar ${className}`}>
      <nav>
        <ul>
          <li>
            <NavLink to="/dashboard" onClick={onLinkClick} className={linkClass}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </NavLink>
          </li>

          {isAdmin && (
            <li>
              <NavLink to="/accounts" onClick={onLinkClick} className={linkClass}>
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Quản lý tài khoản
              </NavLink>
            </li>
          )}

          {(isAdmin || isScheduler) && (
            <li>
              <NavLink to="/subjects" onClick={onLinkClick} className={linkClass}>
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
                </svg>
                Quản lý môn học
              </NavLink>
            </li>
          )}

          <li>
            <NavLink to="/classrooms" onClick={onLinkClick} className={linkClass}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
              </svg>
              {isStudent ? "Danh sách lớp học" : "Quản lý lớp học"}
            </NavLink>
          </li>

          <li>
            <NavLink to="/enrollments" onClick={onLinkClick} className={linkClass}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              {isStudent ? "Đăng ký lớp học" : "Ghi danh học sinh"}
            </NavLink>
          </li>

          <li>
            <NavLink to="/timetable" onClick={onLinkClick} className={linkClass}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {isTeacher ? "Lịch dạy" : isScheduler ? "Xếp lịch học" : "Thời khóa biểu"}
            </NavLink>
          </li>

          <li>
            <NavLink to="/attendance" onClick={onLinkClick} className={linkClass}>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              {isStudent ? "Chuyên cần" : "Điểm danh & Báo cáo"}
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
