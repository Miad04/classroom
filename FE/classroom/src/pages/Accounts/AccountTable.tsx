import type { AccountResponse } from "../../types/account";
import { StatusBadge, DataTable } from "../../components/ui";

interface AccountTableProps {
  accounts: AccountResponse[];
  loading: boolean;
  onEditRoles: (acc: AccountResponse) => void;
  onToggleStatus: (acc: AccountResponse) => void;
}

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "account", label: "Tài khoản" },
  { key: "email", label: "Email" },
  { key: "roles", label: "Vai trò" },
  { key: "status", label: "Trạng thái" },
  { key: "actions", label: "Thao tác", align: "right" as const },
];

export function AccountTable({ accounts, loading, onEditRoles, onToggleStatus }: AccountTableProps) {
  return (
    <DataTable loading={loading} empty={accounts.length === 0} emptyMessage="Không tìm thấy tài khoản nào." columns={COLUMNS}>
      {accounts.map((acc) => (
        <tr key={acc.id} className="hover:bg-slate-50/60 transition">
          <td className="px-6 py-4 font-mono text-xs text-slate-400">{acc.id}</td>
          <td className="px-6 py-4">
            <div className="font-bold text-slate-900">{acc.username}</div>
            {acc.fullName && <div className="text-xs text-slate-500">{acc.fullName}</div>}
          </td>
          <td className="px-6 py-4 font-medium">{acc.email}</td>
          <td className="px-6 py-4">
            <div className="flex flex-wrap gap-1.5">
              {acc.roles.map((r) => (
                <StatusBadge key={r} type="role" status={r} />
              ))}
            </div>
          </td>
          <td className="px-6 py-4">
            <StatusBadge type="account" status={acc.status} />
          </td>
          <td className="px-6 py-4 text-right space-x-2">
            {acc.roles.includes("ROLE_ADMIN") || acc.username.toLowerCase() === "admin" ? (
              <span className="px-3 py-1.5 text-xs font-semibold text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed">
                Mặc định
              </span>
            ) : (
              <>
                <button
                  onClick={() => onEditRoles(acc)}
                  className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition"
                >
                  Sửa quyền
                </button>
                <button
                  onClick={() => onToggleStatus(acc)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition ${
                    acc.status === "ACTIVE"
                      ? "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100"
                      : "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100"
                  }`}
                >
                  {acc.status === "ACTIVE" ? "Khóa" : "Mở khóa"}
                </button>
              </>
            )}
          </td>
        </tr>
      ))}
    </DataTable>
  );
}

export default AccountTable;
