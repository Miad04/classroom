// ===== Request types (match BE DTOs) =====

// Matches: LoginRequest.java → username + password
export interface LoginRequest {
    username: string;
    password: string;
}

// Matches: RegisterRequest.java → username + email + password
export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

// ===== Response types (match BE DTOs) =====

// Matches: AuthResponse.java → accessToken + refreshToken + tokenType
export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    roles: string[];
}