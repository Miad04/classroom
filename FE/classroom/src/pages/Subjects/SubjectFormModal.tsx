import { useState, type FormEvent } from "react";
import Modal from "../../components/ui/Modal";
import type { SubjectResponse, CreateSubjectRequest, UpdateSubjectRequest } from "../../types/subject";

interface SubjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editing: SubjectResponse | null;
  onCreate: (data: CreateSubjectRequest) => Promise<boolean>;
  onUpdate: (id: number, data: UpdateSubjectRequest) => Promise<boolean>;
}

export function SubjectFormModal({ isOpen, onClose, editing, onCreate, onUpdate }: SubjectFormModalProps) {
  const [formData, setFormData] = useState({
    code: editing?.code ?? "",
    description: editing?.description ?? "",
  });
  const [submitting, setSubmitting] = useState(false);

  const set = (patch: Partial<typeof formData>) => setFormData((prev) => ({ ...prev, ...patch }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      code: formData.code.trim().toUpperCase(),
      description: formData.description.trim() || undefined,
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
          {editing ? "Chỉnh sửa Môn Học" : "Thêm Môn Học Mới"}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
              Mã môn học *
            </label>
            <input
              type="text"
              required
              placeholder="Ví dụ: MATH101, PROG202..."
              value={formData.code}
              onChange={(e) => set({ code: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase font-mono font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
              Mô tả môn học
            </label>
            <textarea
              rows={3}
              placeholder="Mô tả tóm tắt nội dung môn học..."
              value={formData.description}
              onChange={(e) => set({ description: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition">
            Hủy
          </button>
          <button type="submit" disabled={submitting} className="px-5 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition disabled:opacity-50">
            {submitting ? "Đang lưu..." : "Lưu môn học"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default SubjectFormModal;
