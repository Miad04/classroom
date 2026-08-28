import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/auth.schema";
import { authService } from "../../services/auth.service";

function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setApiError(null);

    try {
      await authService.register({
        username: data.username,
        email: data.email,
        password: data.password,
      });

      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (_err) {
      setApiError("Đăng ký thất bại. Username hoặc email có thể đã được sử dụng.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100">
      <div className="rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-md bg-white">
        {/* Tiêu đề */}
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Đăng ký tài khoản
        </h1>

        {/* Success message */}
        {success && (
          <div className="mb-4 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
            Đăng ký thành công! Đang chuyển đến trang đăng nhập...
          </div>
        )}

        {/* API error */}
        {apiError && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Tên đăng nhập */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Tên đăng nhập
            </label>
            <input
              type="text"
              placeholder="username"
              {...register("username")}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors
                bg-white text-slate-900 border-gray-300 focus:ring-blue-500 focus:border-blue-500
                ${errors.username ? "border-red-400" : ""}`}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors
                bg-white text-slate-900 border-gray-300 focus:ring-blue-500 focus:border-blue-500
                ${errors.email ? "border-red-400" : ""}`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Mật khẩu */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Mật khẩu
            </label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password")}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors
                bg-white text-slate-900 border-gray-300 focus:ring-blue-500 focus:border-blue-500
                ${errors.password ? "border-red-400" : ""}`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Xác nhận mật khẩu */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("confirmPassword")}
              className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors
                bg-white text-slate-900 border-gray-300 focus:ring-blue-500 focus:border-blue-500
                ${errors.confirmPassword ? "border-red-400" : ""}`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Nút submit */}
          <button
            type="submit"
            disabled={isSubmitting || success}
            className="w-full font-semibold py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer
              bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSubmitting ? "Đang đăng ký..." : "Đăng ký"}
          </button>
        </form>

        {/* Link đăng nhập */}
        <p className="mt-4 text-center text-sm text-gray-500">
          Đã có tài khoản?{" "}
          <Link
            to="/login"
            className="font-medium transition-colors text-blue-600 hover:text-blue-700"
          >
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;