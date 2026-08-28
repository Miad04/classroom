import { z } from "zod";

// Định nghĩa quy tắc validate cho form Login
// BE nhận username + password (LoginRequest.java)
export const loginSchema = z.object({
    username: z
        .string()
        .min(1, "Vui lòng nhập tên đăng nhập"),

    password: z
        .string()
        .min(1, "Vui lòng nhập mật khẩu")
        .min(6, "Mật khẩu ít nhất 6 ký tự"),
});

// z.infer tự tạo TypeScript type từ schema — không cần viết interface riêng
export type LoginFormData = z.infer<typeof loginSchema>;

// Định nghĩa quy tắc validate cho form Register
// BE nhận username + email + password (RegisterRequest.java)
export const registerSchema = z.object({
    username: z
        .string()
        .min(1, "Vui lòng nhập tên đăng nhập")
        .min(3, "Tên đăng nhập ít nhất 3 ký tự"),

    email: z
        .string()
        .min(1, "Vui lòng nhập email")
        .email("Email không đúng định dạng"),

    password: z
        .string()
        .min(1, "Vui lòng nhập mật khẩu")
        .min(6, "Mật khẩu ít nhất 6 ký tự"),

    confirmPassword: z
        .string()
        .min(1, "Vui lòng xác nhận mật khẩu"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
});

export type RegisterFormData = z.infer<typeof registerSchema>;
