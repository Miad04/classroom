import type { AttendanceReportResponse } from "../../types/attendance";
import type { ClassroomResponse } from "../../types/classroom";

interface AttendanceReportProps {
  classrooms: ClassroomResponse[];
  reportClassroomId: number | null;
  reportData: AttendanceReportResponse[];
  loadingReport: boolean;
  onClassroomChange: (id: number) => void;
}

export function AttendanceReport({
  classrooms,
  reportClassroomId,
  reportData,
  loadingReport,
  onClassroomChange,
}: AttendanceReportProps) {
  return (
    <div className="space-y-6">
      {/* Classroom selector */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider whitespace-nowrap">
          Chọn Lớp học:
        </label>
        <select
          value={reportClassroomId || ""}
          onChange={(e) => onClassroomChange(Number(e.target.value))}
          className="px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500"
        >
          {classrooms.map((c) => (
            <option key={c.id} value={c.id}>{c.code}</option>
          ))}
        </select>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        {loadingReport ? (
          <div className="p-12 text-center text-slate-500 text-sm">Đang tạo báo cáo...</div>
        ) : reportData.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">Chưa có dữ liệu điểm danh cho lớp này.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100/80 text-xs uppercase font-bold text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Học sinh</th>
                  <th className="px-6 py-4 text-center">Tổng buổi</th>
                  <th className="px-6 py-4 text-center">Có mặt</th>
                  <th className="px-6 py-4 text-center">Đi trễ</th>
                  <th className="px-6 py-4 text-center">Có phép</th>
                  <th className="px-6 py-4 text-center">Vắng K.Phép</th>
                  <th className="px-6 py-4">Tỉ lệ tham gia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportData.map((r) => (
                  <tr key={r.studentId} className="hover:bg-slate-50/60 transition">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{r.studentFullName || r.studentUsername}</div>
                      <div className="text-xs text-slate-400 font-mono">@{r.studentUsername}</div>
                    </td>
                    <td className="px-6 py-4 text-center font-bold text-slate-800">{r.totalSessions}</td>
                    <td className="px-6 py-4 text-center text-emerald-600 font-bold">{r.presentCount}</td>
                    <td className="px-6 py-4 text-center text-amber-600 font-bold">{r.lateCount}</td>
                    <td className="px-6 py-4 text-center text-blue-600 font-bold">{r.excusedCount}</td>
                    <td className="px-6 py-4 text-center text-rose-600 font-bold">{r.absentCount}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-28 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                          <div
                            className={`h-full ${
                              r.attendanceRate >= 80
                                ? "bg-emerald-500"
                                : r.attendanceRate >= 60
                                ? "bg-amber-500"
                                : "bg-rose-500"
                            }`}
                            style={{ width: `${r.attendanceRate}%` }}
                          />
                        </div>
                        <span className="font-bold text-xs text-slate-800">{r.attendanceRate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AttendanceReport;
