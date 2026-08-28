import api from "./api";
import type { AccountResponse, UpdateRoleRequest, UpdateStatusRequest } from "../types/account";

export const accountService = {
  getCurrentAccount: async (): Promise<AccountResponse> => {
    const res = await api.get<AccountResponse>("/accounts/me");
    return res.data;
  },

  getAllAccounts: async (): Promise<AccountResponse[]> => {
    const res = await api.get<AccountResponse[]>("/admin/accounts");
    return res.data;
  },

  getAccountById: async (id: number): Promise<AccountResponse> => {
    const res = await api.get<AccountResponse>(`/admin/accounts/${id}`);
    return res.data;
  },

  updateRoles: async (id: number, data: UpdateRoleRequest): Promise<AccountResponse> => {
    const res = await api.put<AccountResponse>(`/admin/accounts/${id}/roles`, data);
    return res.data;
  },

  updateStatus: async (id: number, data: UpdateStatusRequest): Promise<AccountResponse> => {
    const res = await api.put<AccountResponse>(`/admin/accounts/${id}/status`, data);
    return res.data;
  },
};

export default accountService;
