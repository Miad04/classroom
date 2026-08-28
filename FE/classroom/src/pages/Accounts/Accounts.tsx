import { useEffect, useState } from "react";
import { useAccounts } from "../../hooks/useAccounts";
import { PageHeader, SearchBar } from "../../components/ui";
import { AccountTable } from "./AccountTable";
import { AccountRoleModal } from "./AccountRoleModal";
import type { AccountResponse, UpdateRoleRequest } from "../../types/account";

function Accounts() {
  const { accounts, loading, fetchAccounts, updateStatus, updateRoles } = useAccounts();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("ALL");
  const [editingAccount, setEditingAccount] = useState<AccountResponse | null>(null);

  useEffect(() => { fetchAccounts(); }, []);

  const handleSaveRoles = async (id: number, data: UpdateRoleRequest): Promise<boolean> => {
    const result = await updateRoles(id, data);
    return result !== null;
  };

  const filteredAccounts = accounts.filter((acc) => {
    const matchesSearch =
      acc.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (acc.fullName && acc.fullName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesRole =
      selectedRoleFilter === "ALL" || acc.roles.includes(selectedRoleFilter);

    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Quản lý Tài Khoản"
        subtitle="Danh sách người dùng và phân quyền hệ thống"
        actions={
          <button
            onClick={fetchAccounts}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-xs shadow-blue-500/20 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Làm mới
          </button>
        }
      />

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 sm:p-5 rounded-2xl shadow-xs border border-slate-200/80">
        <div className="sm:col-span-2">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm theo username, email hoặc họ tên..."
          />
        </div>
        <div>
          <select
            value={selectedRoleFilter}
            onChange={(e) => setSelectedRoleFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs font-medium"
          >
            <option value="ALL">Tất cả vai trò</option>
            <option value="ROLE_ADMIN">Quản trị viên (ADMIN)</option>
            <option value="ROLE_TEACHER">Giáo viên (TEACHER)</option>
            <option value="ROLE_STUDENT">Học sinh (STUDENT)</option>
            <option value="ROLE_SCHEDULER">Điều phối viên (SCHEDULER)</option>
          </select>
        </div>
      </div>

      <AccountTable
        accounts={filteredAccounts}
        loading={loading}
        onEditRoles={setEditingAccount}
        onToggleStatus={updateStatus}
      />

      <AccountRoleModal
        key={editingAccount?.id}
        account={editingAccount}
        onClose={() => setEditingAccount(null)}
        onSave={handleSaveRoles}
      />
    </div>
  );
}

export default Accounts;
