import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useEnrollments } from "../../hooks/useEnrollments";
import classroomService from "../../services/classroom.service";
import accountService from "../../services/account.service";
import timetableService from "../../services/timetable.service";
import { PageHeader, SearchBar } from "../../components/ui";
import { EnrollmentTable } from "./EnrollmentTable";
import { EnrollStudentModal } from "./EnrollStudentModal";
import type { ClassroomResponse } from "../../types/classroom";
import type { AccountResponse } from "../../types/account";

function Enrollments() {
  const { isAdmin, isScheduler, isTeacher, isStudent } = useAuth();
  const canManage = isAdmin || isScheduler || isTeacher;

  const { enrollments, loading, fetchEnrollments, enrollStudent, cancelEnrollment } = useEnrollments();

  const [classrooms, setClassrooms] = useState<ClassroomResponse[]>([]);
  const [students, setStudents] = useState<AccountResponse[]>([]);
  const [selectedClassroomId, setSelectedClassroomId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load dependencies
  useEffect(() => {
    const load = async () => {
      try {
        if (isStudent) {
          const current = await accountService.getCurrentAccount();
          const myEnrollments = await fetchEnrollments(undefined, current.id);
          if (myEnrollments) {
            const enrolledClassIds = new Set(
              myEnrollments.filter((e) => e.status === "ENROLLED").map((e) => e.classroomId)
            );
            const allCls = await classroomService.getAllClassrooms();
            const myClasses = allCls.filter((c) => enrolledClassIds.has(c.id));
            setClassrooms(myClasses);
            if (myClasses.length > 0) setSelectedClassroomId(myClasses[0].id);
          }
        } else if (isTeacher && !isAdmin && !isScheduler) {
          const current = await accountService.getCurrentAccount();
          const [allCls, accs, teacherTimetables] = await Promise.all([
            classroomService.getAllClassrooms(),
            accountService.getAllAccounts().catch(() => [] as AccountResponse[]),
            timetableService.getTimetables({ teacherId: current.id }),
          ]);
          const taughtClassIds = new Set(teacherTimetables.map((tt) => tt.classroomId));
          const teacherClasses = allCls.filter((c) => taughtClassIds.has(c.id));
          setClassrooms(teacherClasses);
          setStudents(accs.filter((a) => a.roles.includes("ROLE_STUDENT")));
          if (teacherClasses.length > 0) setSelectedClassroomId(teacherClasses[0].id);
        } else {
          const [cls, accs] = await Promise.all([
            classroomService.getAllClassrooms(),
            accountService.getAllAccounts().catch(() => [] as AccountResponse[]),
          ]);
          setClassrooms(cls);
          setStudents(accs.filter((a) => a.roles.includes("ROLE_STUDENT")));
          if (cls.length > 0) setSelectedClassroomId(cls[0].id);
        }
      } catch { /* ignore */ }
    };
    load();
  }, [isStudent, isTeacher, isAdmin, isScheduler]);

  useEffect(() => {
    if (!isStudent && selectedClassroomId) {
      fetchEnrollments(selectedClassroomId);
    }
  }, [selectedClassroomId, isStudent]);

  const currentClassroom = classrooms.find((c) => c.id === selectedClassroomId) ?? null;

  const enrolledIds = new Set(
    enrollments.filter((e) => e.status === "ENROLLED").map((e) => e.studentId)
  );

  const handleEnroll = async (studentId: number): Promise<boolean> => {
    if (!selectedClassroomId) return false;
    const res = await enrollStudent({ classroomId: selectedClassroomId, studentId });
    if (res) {
      if (selectedClassroomId) fetchEnrollments(selectedClassroomId);
      return true;
    }
    return false;
  };

  const handleRefresh = async () => {
    if (isStudent) {
      try {
        const current = await accountService.getCurrentAccount();
        fetchEnrollments(undefined, current.id);
      } catch { /* ignore */ }
    } else if (selectedClassroomId) {
      fetchEnrollments(selectedClassroomId);
    }
  };

  const filtered = enrollments.filter((e) => {
    if (isStudent) {
      return e.classroomCode.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return (
      e.studentUsername.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.studentFullName && e.studentFullName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      e.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title={isStudent ? "Lớp Học Đã Ghi Danh" : "Ghi Danh & Danh Sách Lớp"}
        subtitle={
          isStudent
            ? "Danh sách các lớp học bạn đã được ghi danh"
            : "Quản lý danh sách học sinh theo từng lớp học"
        }
        actions={
          <>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 shadow-2xs transition"
            >
              Làm mới
            </button>
            {canManage && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-xs shadow-blue-500/20 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Ghi danh học sinh
              </button>
            )}
          </>
        }
      />

      {/* Selector & search controls */}
      {isStudent ? (
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm theo mã lớp học..."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              1. Chọn lớp học
            </label>
            <select
              value={selectedClassroomId || ""}
              onChange={(e) => setSelectedClassroomId(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 shadow-2xs"
            >
              {classrooms.map((c) => (
                <option key={c.id} value={c.id}>Lớp {c.code} ({c.status})</option>
              ))}
            </select>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">2. Sĩ số & Trạng thái</div>
            <div className="text-lg font-bold text-slate-800 flex items-center gap-3 pt-1">
              <span>
                {enrollments.filter((e) => e.status === "ENROLLED").length} /{" "}
                {currentClassroom?.capacity || "--"} học sinh
              </span>
              {currentClassroom && (
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {currentClassroom.status}
                </span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
              3. Tìm trong danh sách
            </label>
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Tìm học sinh theo tên/email..."
            />
          </div>
        </div>
      )}

      <EnrollmentTable
        enrollments={filtered}
        loading={loading}
        canManage={canManage}
        isStudent={isStudent}
        onCancel={cancelEnrollment}
      />

      <EnrollStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        classroom={currentClassroom}
        students={students}
        enrolledIds={enrolledIds}
        onEnroll={handleEnroll}
      />
    </div>
  );
}

export default Enrollments;
