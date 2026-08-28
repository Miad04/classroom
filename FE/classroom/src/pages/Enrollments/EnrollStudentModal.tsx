import { useState, type FormEvent } from "react";
import Modal from "../../components/ui/Modal";
import type { AccountResponse } from "../../types/account";
import type { ClassroomResponse } from "../../types/classroom";
import { SearchBar } from "../../components/ui";

interface EnrollStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  classroom: ClassroomResponse | null;
  students: AccountResponse[];        // all students (pre-filtered: ROLE_STUDENT)
  enrolledIds: Set<number>;           // currently enrolled student IDs
  onEnroll: (studentId: number) => Promise<boolean>;
}

export function EnrollStudentModal({
  isOpen,
  onClose,
  classroom,
  students,
  enrolledIds,
  onEnroll,
}: EnrollStudentModalProps) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const candidates = students.filter((s) => {
    if (enrolledIds.has(s.id)) return false;
    const q = search.toLowerCase();
    return (
      s.username.toLowerCase().includes(q) ||
      (s.fullName && s.fullName.toLowerCase().includes(q)) ||
      s.email.toLowerCase().includes(q)
    );
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;
    setSubmitting(true);
    const success = await onEnroll(selectedId);
    setSubmitting(false);
    if (success) {
      setSelectedId(null);
      setSearch("");
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="lg">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          Ghi danh học sinh vào lớp{" "}
          <span className="text-blue-600">{classroom?.code}</span>
        </h3>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
            Tìm kiếm học sinh
          </label>
          <SearchBar value={search} onChange={setSearch} placeholder="Nhập tên, username hoặc email..." />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
            Chọn học sinh ({candidates.length} học sinh phù hợp)
          </label>
          <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-2xl divide-y divide-slate-100">
            {candidates.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                Không có học sinh nào chưa ghi danh phù hợp.
              </div>
            ) : (
              candidates.map((s) => (
                <label
                  key={s.id}
                  className={`flex items-center justify-between p-3.5 cursor-pointer hover:bg-slate-50 transition ${
                    selectedId === s.id ? "bg-blue-50/70 border-l-4 border-blue-600" : ""
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{s.fullName || s.username}</div>
                    <div className="text-xs text-slate-500">{s.email}</div>
                  </div>
                  <input
                    type="radio"
                    name="selectedStudent"
                    checked={selectedId === s.id}
                    onChange={() => setSelectedId(s.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                </label>
              ))
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition">
            Hủy
          </button>
          <button
            type="submit"
            disabled={submitting || !selectedId}
            className="px-5 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition disabled:opacity-50"
          >
            {submitting ? "Đang ghi danh..." : "Xác nhận ghi danh"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default EnrollStudentModal;
