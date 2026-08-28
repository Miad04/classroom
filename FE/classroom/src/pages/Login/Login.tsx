import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { loginSchema, type LoginFormData } from "../../schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import authService from "../../services/auth.service";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [apiError, setApiError] = useState<string | null>(null);

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ||
    "/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setApiError(null);
    try {
      const response = await authService.login({
        username: data.username,
        password: data.password,
      });

      login(response.accessToken, response.refreshToken, {
        username: data.username,
        roles: response.roles,
      });

      navigate(from, { replace: true });
    } catch (_err) {
      setApiError(
        "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.",
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100">
      <div className="rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-md bg-white">
        {/* Tiêu đề */}
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Đăng nhập
        </h1>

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
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Mật khẩu */}
          <div className="mb-6">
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

          {/* Nút submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full font-semibold py-2.5 rounded-lg transition disabled:opacity-50 cursor-pointer
              bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSubmitting ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        {/* Link đăng ký */}
        <p className="mt-4 text-center text-sm text-gray-500">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="font-medium transition-colors text-blue-600 hover:text-blue-700"
          >
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
