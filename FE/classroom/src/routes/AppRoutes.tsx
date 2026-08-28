import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoutes from "./ProtectedRoutes";
import RoleProtectedRoute from "./RoleProtectedRoute";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Accounts from "../pages/Accounts/Accounts";
import Subjects from "../pages/Subjects/Subjects";
import Classrooms from "../pages/Classrooms/Classrooms";
import Timetable from "../pages/Timetable/Timetable";
import Enrollments from "../pages/Enrollments/Enrollments";
import Attendance from "../pages/Attendance/Attendance";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoutes />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Admin routes */}
          <Route element={<RoleProtectedRoute allowedRoles={["ROLE_ADMIN"]} />}>
            <Route path="/accounts" element={<Accounts />} />
          </Route>

          {/* Subjects (Admin / Scheduler) */}
          <Route element={<RoleProtectedRoute allowedRoles={["ROLE_ADMIN", "ROLE_SCHEDULER"]} />}>
            <Route path="/subjects" element={<Subjects />} />
          </Route>

          {/* Classrooms */}
          <Route path="/classrooms" element={<Classrooms />} />

          {/* Enrollments */}
          <Route path="/enrollments" element={<Enrollments />} />

          {/* Timetable */}
          <Route path="/timetable" element={<Timetable />} />

          {/* Attendance (Admin / Teacher) */}
          <Route element={<RoleProtectedRoute allowedRoles={["ROLE_ADMIN", "ROLE_TEACHER"]} />}>
            <Route path="/attendance" element={<Attendance />} />
          </Route>
        </Route>
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="p-12 text-center text-slate-500">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">404</h2>
            <p>Trang bạn tìm kiếm không tồn tại hoặc bạn không có quyền truy cập.</p>
          </div>
        }
      />
    </Routes>
  );
}

export default AppRoutes;