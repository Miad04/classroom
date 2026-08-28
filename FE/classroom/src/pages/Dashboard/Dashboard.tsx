import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import classroomService from "../../services/classroom.service";
import subjectService from "../../services/subject.service";
import timetableService from "../../services/timetable.service";
import accountService from "../../services/account.service";

function Dashboard() {
  const { user, isAdmin, isTeacher, isScheduler, isStudent } = useAuth();
  const [stats, setStats] = useState<{
    classroomsCount: number;
    subjectsCount: number;
    timetablesCount: number;
    accountsCount: number;
  }>({
    classroomsCount: 0,
    subjectsCount: 0,
    timetablesCount: 0,
    accountsCount: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [cls, subs, tts, accs] = await Promise.all([
          classroomService.getAllClassrooms().catch(() => []),
          subjectService.getAllSubjects().catch(() => []),
          timetableService.getTimetables().catch(() => []),
          isAdmin ? accountService.getAllAccounts().catch(() => []) : Promise.resolve([]),
        ]);
        setStats({
          classroomsCount: cls.length,
          subjectsCount: subs.length,
          timetablesCount: tts.length,
          accountsCount: accs.length,
        });
      } catch {
        // Ignored
      }
    };
    loadStats();
  }, [isAdmin]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg shadow-blue-500/15 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold mb-3 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Hệ thống Quản lý Lớp học Trực tuyến
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Xin chào, {user?.fullName || user?.username}! 👋
          </h1>
          <p className="mt-2 text-blue-100 text-sm sm:text-base leading-relaxed">
            Chào mừng bạn đến với <strong>Classroom Management System</strong>. Hãy sử dụng thanh điều hướng bên trái hoặc các lối tắt bên dưới để quản lý các hoạt động lớp học.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lớp học</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">{stats.classroomsCount}</div>
            <div className="text-xs text-slate-400 mt-0.5">Tổng số lớp trong hệ thống</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Môn học</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">{stats.subjectsCount}</div>
            <div className="text-xs text-slate-400 mt-0.5">Môn đào tạo hiện hành</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Slot Thời Khóa Biểu</div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">{stats.timetablesCount}</div>
            <div className="text-xs text-slate-400 mt-0.5">Ca học đã lên lịch</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {isAdmin ? "Tài khoản hệ thống" : "Vai trò của bạn"}
            </div>
            <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
              {isAdmin ? stats.accountsCount : isTeacher ? "Giáo viên" : isStudent ? "Học sinh" : isScheduler ? "Điều phối" : "Người dùng"}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {isAdmin ? "Người dùng quản lý" : "Quyền hạn truy cập"}
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Quick Action Links */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Lối tắt chức năng</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <Link
            to="/classrooms"
            className="p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition group flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-105 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">Quản lý Lớp học</div>
              <div className="text-xs text-slate-400">Xem danh sách lớp & sĩ số</div>
            </div>
          </Link>

          <Link
            to="/enrollments"
            className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition group flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm group-hover:text-emerald-600 transition">Ghi danh học sinh</div>
              <div className="text-xs text-slate-400">Thêm học sinh vào lớp</div>
            </div>
          </Link>

          <Link
            to="/timetable"
            className="p-4 rounded-2xl border border-slate-200 hover:border-purple-500 hover:bg-purple-50/50 transition group flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center group-hover:scale-105 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm group-hover:text-purple-600 transition">Thời khóa biểu</div>
              <div className="text-xs text-slate-400">Lưới ca học theo tuần</div>
            </div>
          </Link>

          {(isAdmin || isTeacher) && (
            <Link
              to="/attendance"
              className="p-4 rounded-2xl border border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 transition group flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-105 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-amber-600 transition">Điểm danh & Báo cáo</div>
                <div className="text-xs text-slate-400">Ghi nhận có mặt & chuyên cần</div>
              </div>
            </Link>
          )}

          {(isAdmin || isScheduler) && (
            <Link
              to="/subjects"
              className="p-4 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 transition group flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition">Quản lý Môn học</div>
                <div className="text-xs text-slate-400">Danh mục mã môn học</div>
              </div>
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/accounts"
              className="p-4 rounded-2xl border border-slate-200 hover:border-rose-500 hover:bg-rose-50/50 transition group flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center group-hover:scale-105 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm group-hover:text-rose-600 transition">Quản lý Tài khoản</div>
                <div className="text-xs text-slate-400">Phân quyền & khóa tài khoản</div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
