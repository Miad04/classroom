import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface AuthUser {
  username: string;
  fullName?: string;
  email?: string;
  roles?: string[];
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (accessToken: string, refreshToken: string, user: AuthUser) => void;
  logout: () => void;
  hasRole: (role: string) => boolean;
  isAdmin: boolean;
  isStudent: boolean;
  isTeacher: boolean;
  isScheduler: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem("token"),
  );

  const [refreshToken, setRefreshToken] = useState<string | null>(() =>
    localStorage.getItem("refreshToken"),
  );

  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(
    (newAccessToken: string, newRefreshToken: string, newUser: AuthUser) => {
      localStorage.setItem("token", newAccessToken);
      localStorage.setItem("refreshToken", newRefreshToken);
      localStorage.setItem("user", JSON.stringify(newUser));
      setToken(newAccessToken);
      setRefreshToken(newRefreshToken);
      setUser(newUser);
    },
    [],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setToken(null);
    setRefreshToken(null);
    setUser(null);
  }, []);

  const hasRole = useCallback(
    (role: string) => {
      if (!user || !user.roles) return false;
      return user.roles.includes(role);
    },
    [user],
  );

  const isAdmin = !!user?.roles?.includes("ROLE_ADMIN");
  const isStudent = !!user?.roles?.includes("ROLE_STUDENT");
  const isTeacher = !!user?.roles?.includes("ROLE_TEACHER");
  const isScheduler = !!user?.roles?.includes("ROLE_SCHEDULER");

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        isAuthenticated: !!token,
        login,
        logout,
        hasRole,
        isAdmin,
        isStudent,
        isTeacher,
        isScheduler
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth phải dùng bên trong AuthProvider");
  return ctx;
}
