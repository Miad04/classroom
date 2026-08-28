import type { EnrollmentResponse } from "../../types/enrollment";
import type { TimetableResponse } from "../../types/timetable";
import type { AttendanceStatus } from "../../types/attendance";

const STATUS_CONFIG: Record<AttendanceStatus, { label: string; activeClass: string }> = {
  PRESENT: { label: "Có mặt", activeClass: "bg-emerald-600 text-white border-emerald-600 shadow-xs" },
  LATE: { label: "Đi trễ", activeClass: "bg-amber-500 text-white border-amber-500 shadow-xs" },
  EXCUSED: { label: "Có phép", activeClass: "bg-blue-600 text-white border-blue-600 shadow-xs" },
  ABSENT: { label: "Vắng", activeClass: "bg-rose-600 text-white border-rose-600 shadow-xs" },
};

const STATUSES = (["PRESENT", "LATE", "EXCUSED", "ABSENT"] as AttendanceStatus[]);

interface AttendanceMarkSheetProps {
  classStudents: EnrollmentResponse[];
  sheetData: Record<number, { status: AttendanceStatus; note: string }>;
  selectedTimetable: TimetableResponse | undefined;
  loadingSheet: boolean;
  savingSheet: boolean;
  canMark: boolean;
  onMarkAll: (status: AttendanceStatus) => void;
  onStatusChange: (studentId: number, status: AttendanceStatus) => void;
  onNoteChange: (studentId: number, note: string) => void;
  onSave: () => void;
}

export function AttendanceMarkSheet({
  classStudents,
  sheetData,
  selectedTimetable,
  loadingSheet,
  savingSheet,
  canMark,
  onMarkAll,
  onStatusChange,
  onNoteChange,
  onSave,
}: AttendanceMarkSheetProps) {
  if (loadingSheet) {
    return (
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        <div className="p-12 text-center text-slate-500 text-sm">Đang tải danh sách điểm danh...</div>
      </div>
    );
  }

  if (classStudents.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        <div className="p-12 text-center text-slate-500 text-sm">
          Lớp này chưa có học sinh nào được ghi danh. Vui lòng vào trang{" "}
          <strong>Ghi Danh</strong> để thêm học sinh.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
      <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="text-sm font-bold text-slate-900">
          Danh sách học sinh ({classStudents.length} học sinh)
        </div>
        {selectedTimetable && (
          <div className="text-xs text-slate-600 font-medium">
            Giảng viên:{" "}
            <strong className="text-slate-900">{selectedTimetable.teacherFullName}</strong> • Phòng:{" "}
            <strong className="text-slate-900">{selectedTimetable.room || "Chưa có"}</strong>
          </div>
        )}
      </div>

      <div className="divide-y divide-slate-100">
        {classStudents.map((en, index) => {
          const currentStatus = sheetData[en.studentId]?.status || "PRESENT";
          const currentNote = sheetData[en.studentId]?.note || "";

          return (
            <div
              key={en.id}
              className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 transition"
            >
              <div className="flex items-center gap-3.5 min-w-[220px]">
                <span className="w-6 text-xs text-slate-400 font-mono">{index + 1}</span>
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    {en.studentFullName || en.studentUsername}
                  </div>
                  <div className="text-xs text-slate-400 font-mono">@{en.studentUsername}</div>
                </div>
              </div>

              {/* Status Buttons */}
              <div className="grid grid-cols-4 gap-2 w-full md:w-auto">
                {STATUSES.map((st) => {
                  const active = currentStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onStatusChange(en.studentId, st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        active
                          ? STATUS_CONFIG[st].activeClass
                          : "border-slate-200 text-slate-600 hover:bg-slate-100 bg-white"
                      }`}
                    >
                      {STATUS_CONFIG[st].label}
                    </button>
                  );
                })}
              </div>

              {/* Note Input */}
              <div className="w-full md:w-64">
                <input
                  type="text"
                  placeholder="Ghi chú (lý do vắng, trễ...)"
                  value={currentNote}
                  onChange={(e) => onNoteChange(en.studentId, e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                />
              </div>
            </div>
          );
        })}
      </div>

      {canMark && (
        <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          {/* Quick mark all */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onMarkAll("PRESENT")}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition"
            >
              ✓ Tất cả Có mặt
            </button>
            <button
              type="button"
              onClick={() => onMarkAll("ABSENT")}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition"
            >
              ✕ Tất cả Vắng
            </button>
          </div>
          <button
            type="button"
            disabled={savingSheet}
            onClick={onSave}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/20 transition disabled:opacity-50 flex items-center gap-2"
          >
            {savingSheet ? (
              <>Đang lưu điểm danh...</>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Lưu bảng điểm danh
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default AttendanceMarkSheet;
