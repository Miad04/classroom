import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useAttendance } from "../../hooks/useAttendance";
import { PageHeader } from "../../components/ui";
import { AttendanceMarkSheet } from "./AttendanceMarkSheet";
import { AttendanceReport } from "./AttendanceReport";
import accountService from "../../services/account.service";

type Tab = "MARK" | "REPORT";

function Attendance() {
  const { isAdmin, isTeacher, isScheduler } = useAuth();
  const canMark = isAdmin || isTeacher;
  const isTeacherOnly = isTeacher && !isAdmin && !isScheduler;

  const {
    timetables,
    classrooms,
    classStudents,
    sheetData,
    reportData,
    loadingSheet,
    savingSheet,
    loadingReport,
    fetchDependencies,
    loadSheet,
    markAll,
    updateStudentStatus,
    updateStudentNote,
    saveAttendance,
    fetchReport,
  } = useAttendance();

  const [activeTab, setActiveTab] = useState<Tab>("MARK");
  const [selectedTimetableId, setSelectedTimetableId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [reportClassroomId, setReportClassroomId] = useState<number | null>(null);

  // Bootstrap
  useEffect(() => {
    const init = async () => {
      let teacherId: number | undefined = undefined;
      if (isTeacherOnly) {
        try {
          const me = await accountService.getCurrentAccount();
          teacherId = me.id;
        } catch { /* ignore */ }
      }
      const { timetables: tt, classrooms: cls } = await fetchDependencies(teacherId);
      if (tt.length > 0) setSelectedTimetableId(tt[0].id);
      if (cls.length > 0) setReportClassroomId(cls[0].id);
    };
    init();
  }, [fetchDependencies, isTeacherOnly]);

  // Load attendance sheet when timetable or date changes
  useEffect(() => {
    if (!selectedTimetableId || !selectedDate) return;
    const tt = timetables.find((t) => t.id === selectedTimetableId);
    if (!tt) return;
    loadSheet(selectedTimetableId, tt.classroomId, selectedDate);
  }, [selectedTimetableId, selectedDate, timetables]);

  // Load report when switching to REPORT tab or changing classroom
  useEffect(() => {
    if (activeTab !== "REPORT" || !reportClassroomId) return;
    fetchReport(reportClassroomId);
  }, [activeTab, reportClassroomId]);

  const selectedTimetable = timetables.find((t) => t.id === selectedTimetableId);

  const handleSave = () => {
    if (selectedTimetableId && selectedDate) {
      saveAttendance(selectedTimetableId, selectedDate);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Điểm Danh & Chuyên Cần"
        subtitle="Ghi nhận tình hình có mặt của học sinh và theo dõi tỷ lệ chuyên cần"
        actions={
          <div className="inline-flex bg-slate-200/80 p-1 rounded-2xl">
            {(["MARK", "REPORT"] as Tab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                  activeTab === tab
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab === "MARK" ? "Điểm danh buổi học" : "Báo cáo tổng kết"}
              </button>
            ))}
          </div>
        }
      />

      {activeTab === "MARK" && (
        <div className="space-y-6">
          {/* Controls bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                1. Chọn Ca học / Lịch
              </label>
              <select
                value={selectedTimetableId || ""}
                onChange={(e) => setSelectedTimetableId(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              >
                {timetables.length === 0 ? (
                  <option value="">Chưa có thời khóa biểu nào</option>
                ) : (
                  timetables.map((tt) => (
                    <option key={tt.id} value={tt.id}>
                      Lớp {tt.classroomCode} • Môn {tt.subjectCode} • {tt.dayOfWeek} ({tt.slot})
                    </option>
                  ))
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                2. Ngày điểm danh
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs"
              />
            </div>
          </div>

          <AttendanceMarkSheet
            classStudents={classStudents}
            sheetData={sheetData}
            selectedTimetable={selectedTimetable}
            loadingSheet={loadingSheet}
            savingSheet={savingSheet}
            canMark={canMark}
            onMarkAll={markAll}
            onStatusChange={updateStudentStatus}
            onNoteChange={updateStudentNote}
            onSave={handleSave}
          />
        </div>
      )}

      {activeTab === "REPORT" && (
        <AttendanceReport
          classrooms={classrooms}
          reportClassroomId={reportClassroomId}
          reportData={reportData}
          loadingReport={loadingReport}
          onClassroomChange={(id) => setReportClassroomId(id)}
        />
      )}
    </div>
  );
}

export default Attendance;
