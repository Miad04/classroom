export interface AccountResponse {
  id: number;
  username: string;
  email: string;
  fullName?: string;
  phone?: string;
  status: 'ACTIVE' | 'LOCKED';
  roles: string[];
  createdAt: string;
}

export interface UpdateRoleRequest {
  roles: string[];
}

export interface UpdateStatusRequest {
  status: 'ACTIVE' | 'LOCKED';
}
