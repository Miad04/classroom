import { useState, useCallback } from "react";
import accountService from "../services/account.service";
import type { AccountResponse, UpdateRoleRequest, UpdateStatusRequest } from "../types/account";
import { useToast } from "../contexts/ToastContext";

export function useAccounts() {
  const { showToast } = useToast();
  const [accounts, setAccounts] = useState<AccountResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAccounts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await accountService.getAllAccounts();
      setAccounts(data);
    } catch {
      showToast("Không thể tải danh sách tài khoản", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const updateStatus = useCallback(async (account: AccountResponse): Promise<boolean> => {
    const newStatus: UpdateStatusRequest["status"] = account.status === "ACTIVE" ? "LOCKED" : "ACTIVE";
    try {
      await accountService.updateStatus(account.id, { status: newStatus });
      setAccounts((prev) =>
        prev.map((acc) => (acc.id === account.id ? { ...acc, status: newStatus } : acc))
      );
      showToast(
        `Đã ${newStatus === "ACTIVE" ? "mở khóa" : "khóa"} tài khoản ${account.username}`,
        "success"
      );
      return true;
    } catch {
      showToast("Cập nhật trạng thái thất bại", "error");
      return false;
    }
  }, [showToast]);

  const updateRoles = useCallback(async (id: number, data: UpdateRoleRequest): Promise<AccountResponse | null> => {
    try {
      const updated = await accountService.updateRoles(id, data);
      setAccounts((prev) => prev.map((acc) => (acc.id === updated.id ? updated : acc)));
      showToast("Cập nhật quyền thành công", "success");
      return updated;
    } catch {
      showToast("Cập nhật quyền thất bại", "error");
      return null;
    }
  }, [showToast]);

  return { accounts, loading, fetchAccounts, updateStatus, updateRoles };
}
