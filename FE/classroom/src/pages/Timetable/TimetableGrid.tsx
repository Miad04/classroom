import type { TimetableResponse } from "../../types/timetable";
import type { DayOfWeek, Slot } from "../../types/timetable";

const DAYS_OF_WEEK: DayOfWeek[] = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
const SLOTS: Slot[] = ["SLOT_1", "SLOT_2", "SLOT_3", "SLOT_4"];

const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: "Thứ Hai",
  TUESDAY: "Thứ Ba",
  WEDNESDAY: "Thứ Tư",
  THURSDAY: "Thứ Năm",
  FRIDAY: "Thứ Sáu",
  SATURDAY: "Thứ Bảy",
};

const SLOT_LABELS: Record<Slot, string> = {
  SLOT_1: "Slot 1 (07:30 - 09:30)",
  SLOT_2: "Slot 2 (09:45 - 11:45)",
  SLOT_3: "Slot 3 (13:00 - 15:00)",
  SLOT_4: "Slot 4 (15:15 - 17:15)",
};

interface TimetableGridProps {
  timetables: TimetableResponse[];
  loading: boolean;
  canManage: boolean;
  onAdd: (day: DayOfWeek, slot: Slot) => void;
  onEdit: (item: TimetableResponse) => void;
  onDelete: (id: number) => void;
}

export function TimetableGrid({ timetables, loading, canManage, onAdd, onEdit, onDelete }: TimetableGridProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-3xl shadow-xs border border-slate-200/80 overflow-hidden">
        <div className="p-12 text-center">
          <div className="inline-flex items-center gap-2 text-slate-500 text-sm">
            <svg className="w-4 h-4 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Đang tải thời khóa biểu...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xs border border-slate-200/80 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-100/80 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <th className="p-4 text-left w-48 border-r border-slate-200">Ca học / Thứ</th>
              {DAYS_OF_WEEK.map((day) => (
                <th key={day} className="p-4 text-center min-w-[170px] border-r border-slate-200 last:border-r-0">
                  {DAY_LABELS[day]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {SLOTS.map((slot) => (
              <tr key={slot} className="hover:bg-slate-50/40 transition">
                <td className="p-4 font-bold text-xs text-slate-600 bg-slate-50/60 border-r border-slate-200">
                  {SLOT_LABELS[slot]}
                </td>
                {DAYS_OF_WEEK.map((day) => {
                  const matched = timetables.filter((t) => t.dayOfWeek === day && t.slot === slot);
                  return (
                    <td key={day} className="p-3 align-top border-r border-slate-200 last:border-r-0 min-h-[100px]">
                      {matched.length === 0 ? (
                        canManage ? (
                          <button
                            onClick={() => onAdd(day, slot)}
                            className="w-full h-16 border-2 border-dashed border-slate-200 hover:border-blue-500 rounded-2xl flex items-center justify-center text-xs text-slate-400 hover:text-blue-600 hover:bg-blue-50/40 transition font-semibold"
                          >
                            + Xếp lịch
                          </button>
                        ) : (
                          <div className="h-16 flex items-center justify-center text-xs text-slate-300">—</div>
                        )
                      ) : (
                        <div className="space-y-2">
                          {matched.map((item) => (
                            <div
                              key={item.id}
                              className="group relative bg-blue-50/90 hover:bg-blue-100 p-3 rounded-2xl border border-blue-200/80 transition shadow-2xs"
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-extrabold text-xs text-blue-900 font-mono">
                                  {item.subjectCode}
                                </span>
                                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-200 text-blue-800 rounded">
                                  Lớp {item.classroomCode}
                                </span>
                              </div>
                              <div className="mt-1 text-xs text-slate-700">
                                GV: <span className="font-bold text-slate-900">{item.teacherFullName}</span>
                              </div>
                              {item.room && (
                                <div className="mt-0.5 text-[11px] text-slate-500 flex items-center gap-1">
                                  <span>📍 Phòng:</span>
                                  <span className="font-bold text-slate-700">{item.room}</span>
                                </div>
                              )}
                              {canManage && (
                                <div className="mt-2 pt-2 border-t border-blue-200 flex justify-end gap-1">
                                  <button
                                    onClick={() => onEdit(item)}
                                    className="px-2 py-0.5 text-[11px] font-bold bg-white text-slate-700 rounded-lg shadow-2xs hover:bg-slate-50 border border-slate-200"
                                  >
                                    Sửa
                                  </button>
                                  <button
                                    onClick={() => onDelete(item.id)}
                                    className="px-2 py-0.5 text-[11px] font-bold bg-rose-50 text-rose-600 rounded-lg shadow-2xs hover:bg-rose-100 border border-rose-200"
                                  >
                                    Xóa
                                  </button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TimetableGrid;
