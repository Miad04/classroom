import { useState, type FormEvent } from "react";
import Modal from "../../components/ui/Modal";
import type { TimetableResponse, CreateTimetableRequest, UpdateTimetableRequest, DayOfWeek, Slot } from "../../types/timetable";
import type { ClassroomResponse } from "../../types/classroom";
import type { SubjectResponse } from "../../types/subject";
import type { AccountResponse } from "../../types/account";

const DAYS_OF_WEEK: DayOfWeek[] = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
const SLOTS: Slot[] = ["SLOT_1", "SLOT_2", "SLOT_3", "SLOT_4"];
const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: "Thứ Hai", TUESDAY: "Thứ Ba", WEDNESDAY: "Thứ Tư",
  THURSDAY: "Thứ Năm", FRIDAY: "Thứ Sáu", SATURDAY: "Thứ Bảy",
};

interface TimetableFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editing: TimetableResponse | null;
  classrooms: ClassroomResponse[];
  subjects: SubjectResponse[];
  teachers: AccountResponse[];
  defaultDay?: DayOfWeek;
  defaultSlot?: Slot;
  onCreate: (data: CreateTimetableRequest) => Promise<boolean>;
  onUpdate: (id: number, data: UpdateTimetableRequest) => Promise<boolean>;
}

type FormData = {
  classroomId: number;
  subjectId: number;
  teacherId: number;
  dayOfWeek: DayOfWeek;
  slot: Slot;
  room: string;
};

export function TimetableFormModal({
  isOpen,
  onClose,
  editing,
  classrooms,
  subjects,
  teachers,
  defaultDay = "MONDAY",
  defaultSlot = "SLOT_1",
  onCreate,
  onUpdate,
}: TimetableFormModalProps) {
  const [formData, setFormData] = useState<FormData>({
    classroomId: editing?.classroomId ?? classrooms[0]?.id ?? 0,
    subjectId: editing?.subjectId ?? subjects[0]?.id ?? 0,
    teacherId: editing?.teacherId ?? teachers[0]?.id ?? 0,
    dayOfWeek: editing?.dayOfWeek ?? defaultDay,
    slot: editing?.slot ?? defaultSlot,
    room: editing?.room ?? "",
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (patch: Partial<FormData>) => setFormData((prev) => ({ ...prev, ...patch }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      classroomId: Number(formData.classroomId),
      subjectId: Number(formData.subjectId),
      teacherId: Number(formData.teacherId),
      dayOfWeek: formData.dayOfWeek,
      slot: formData.slot,
      room: formData.room.trim() || undefined,
    };

    const success = editing
      ? await onUpdate(editing.id, payload)
      : await onCreate(payload);

    setSubmitting(false);
    if (success) onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          {editing ? "Chỉnh sửa Lịch Học" : "Thêm Lịch Học Mới"}
        </h3>

        <div className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Lớp học *</label>
            <select value={formData.classroomId} onChange={(e) => set({ classroomId: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500">
              {classrooms.map((c) => <option key={c.id} value={c.id}>Lớp {c.code}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Môn học *</label>
            <select value={formData.subjectId} onChange={(e) => set({ subjectId: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500">
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.code}{s.description ? ` - ${s.description}` : ""}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Giáo viên giảng dạy *</label>
            <select value={formData.teacherId} onChange={(e) => set({ teacherId: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500">
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.fullName || t.username} ({t.email})</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Thứ trong tuần *</label>
              <select value={formData.dayOfWeek} onChange={(e) => set({ dayOfWeek: e.target.value as DayOfWeek })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500">
                {DAYS_OF_WEEK.map((d) => <option key={d} value={d}>{DAY_LABELS[d]}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Ca học (Slot) *</label>
              <select value={formData.slot} onChange={(e) => set({ slot: e.target.value as Slot })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500">
                {SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Phòng học</label>
            <input type="text" placeholder="Ví dụ: P.302, Lab 4, Zoom..."
              value={formData.room} onChange={(e) => set({ room: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition">
            Hủy
          </button>
          <button type="submit" disabled={submitting} className="px-5 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition disabled:opacity-50">
            {submitting ? "Đang lưu..." : "Lưu lịch học"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default TimetableFormModal;
