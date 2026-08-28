import { useState, type FormEvent } from "react";
import Modal from "../../components/ui/Modal";
import type { ClassStatus, ClassroomResponse, CreateClassroomRequest, UpdateClassroomRequest } from "../../types/classroom";

const STATUS_LIST: { value: ClassStatus; label: string }[] = [
  { value: "STUDYING", label: "Đang học (STUDYING)" },
  { value: "PAUSED", label: "Tạm dừng (PAUSED)" },
  { value: "FINISHED", label: "Kết thúc (FINISHED)" },
];

interface FormData {
  code: string;
  status: ClassStatus;
  startDate: string;
  endDate: string;
  capacity: number;
}

const DEFAULT_FORM: FormData = {
  code: "",
  status: "STUDYING",
  startDate: "",
  endDate: "",
  capacity: 30,
};

interface ClassroomFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editing: ClassroomResponse | null;
  onCreate: (data: CreateClassroomRequest) => Promise<boolean>;
  onUpdate: (id: number, data: UpdateClassroomRequest) => Promise<boolean>;
}

export function ClassroomFormModal({
  isOpen,
  onClose,
  editing,
  onCreate,
  onUpdate,
}: ClassroomFormModalProps) {
  const [formData, setFormData] = useState<FormData>(
    editing
      ? {
          code: editing.code,
          status: editing.status || "STUDYING",
          startDate: editing.startDate || "",
          endDate: editing.endDate || "",
          capacity: editing.capacity,
        }
      : DEFAULT_FORM
  );
  const [submitting, setSubmitting] = useState(false);

  // Sync form when editing changes


  // Use local state initialized from props when modal opens
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      code: formData.code.trim().toUpperCase(),
      status: formData.status,
      startDate: formData.startDate || undefined,
      endDate: formData.endDate || undefined,
      capacity: Number(formData.capacity),
    };

    const success = editing
      ? await onUpdate(editing.id, payload)
      : await onCreate(payload);

    setSubmitting(false);
    if (success) onClose();
  };

  // Reset form when opening
  const set = (patch: Partial<FormData>) => setFormData((prev) => ({ ...prev, ...patch }));

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          {editing ? "Chỉnh sửa Lớp Học" : "Thêm Lớp Học Mới"}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
              Mã lớp học *
            </label>
            <input
              type="text"
              required
              placeholder="Ví dụ: K65-CS01, CLC-02..."
              value={formData.code}
              onChange={(e) => set({ code: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase font-mono font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Trạng thái
              </label>
              <select
                value={formData.status}
                onChange={(e) => set({ status: e.target.value as ClassStatus })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {STATUS_LIST.map((st) => (
                  <option key={st.value} value={st.value}>{st.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Sĩ số tối đa *
              </label>
              <input
                type="number"
                min={1}
                max={200}
                required
                value={formData.capacity}
                onChange={(e) => set({ capacity: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Ngày bắt đầu
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => set({ startDate: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                Ngày kết thúc
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => set({ endDate: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition disabled:opacity-50"
          >
            {submitting ? "Đang lưu..." : "Lưu lớp học"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ClassroomFormModal;
