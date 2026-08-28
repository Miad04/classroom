import api from "./api";

import type {
    LoginRequest,
    RegisterRequest,
    AuthResponse,
} from "../types/auth";

export const authService = {
    async login(data: LoginRequest): Promise<AuthResponse> {
        const { data: loginData } = await api.post<AuthResponse>("/auth/login", data);
        return loginData;
    },

    async register(data: RegisterRequest): Promise<string> {
        const { data: message } = await api.post<string>("/auth/register", data);
        return message;
    },

    async logout(refreshToken: string): Promise<void> {
        await api.post<void>("/auth/logout", { refreshToken });
    },

    async refreshToken(refreshToken: string): Promise<AuthResponse> {
        const { data } = await api.post<AuthResponse>("/auth/refresh-token", { refreshToken });
        return data;
    },
};

export default authService;