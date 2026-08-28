import { useState } from "react";
import Modal from "../../components/ui/Modal";
import type { AccountResponse, UpdateRoleRequest } from "../../types/account";
import { useToast } from "../../contexts/ToastContext";

const AVAILABLE_ROLES = [
  { value: "ROLE_TEACHER", label: "Giáo viên (TEACHER)" },
  { value: "ROLE_STUDENT", label: "Học sinh (STUDENT)" },
  { value: "ROLE_SCHEDULER", label: "Điều phối viên (SCHEDULER)" },
];

interface AccountRoleModalProps {
  account: AccountResponse | null;
  onClose: () => void;
  onSave: (id: number, data: UpdateRoleRequest) => Promise<boolean>;
}

export function AccountRoleModal({ account, onClose, onSave }: AccountRoleModalProps) {
  const { showToast } = useToast();
  const [selectedRoles, setSelectedRoles] = useState<string[]>(account?.roles ?? []);
  const [submitting, setSubmitting] = useState(false);

  const handleToggle = (role: string) => {
    if (selectedRoles.includes(role)) {
      if (selectedRoles.length === 1) {
        showToast("Tài khoản phải có ít nhất 1 role", "warning");
        return;
      }
      setSelectedRoles((prev) => prev.filter((r) => r !== role));
    } else {
      setSelectedRoles((prev) => [...prev, role]);
    }
  };

  const handleSave = async () => {
    if (!account) return;
    setSubmitting(true);
    const success = await onSave(account.id, { roles: selectedRoles });
    setSubmitting(false);
    if (success) onClose();
  };

  return (
    <Modal isOpen={!!account} onClose={onClose}>
      <div className="bg-white rounded-3xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          Phân quyền tài khoản:{" "}
          <span className="text-blue-600">{account?.username}</span>
        </h3>
        <p className="text-xs text-slate-500">Chọn danh sách vai trò cấp cho tài khoản này:</p>

        <div className="space-y-2 py-2">
          {AVAILABLE_ROLES.map((r) => {
            const checked = selectedRoles.includes(r.value);
            return (
              <label
                key={r.value}
                onClick={() => handleToggle(r.value)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition ${
                  checked
                    ? "border-blue-500 bg-blue-50/70 text-blue-900"
                    : "border-slate-200 hover:bg-slate-50 text-slate-700"
                }`}
              >
                <span className="text-sm font-bold">{r.label}</span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => {}}
                  className="h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
              </label>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={handleSave}
            className="px-5 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xs transition disabled:opacity-50"
          >
            {submitting ? "Đang lưu..." : "Lưu thay đổi"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default AccountRoleModal;
