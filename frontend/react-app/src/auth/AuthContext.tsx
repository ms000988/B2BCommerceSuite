import { createContext, useState, useEffect, ReactNode } from "react";
import { jwtDecode } from "jwt-decode";

interface AuthUser {
  username: string;
  role: string;
  userId: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => {},
  logout: () => {},
});

const extractUser = (token: string): AuthUser => {
  const decoded: any = jwtDecode(token);

  return {
    username:
      decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
    role:
      decoded[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ],
    userId: decoded["UserId"],
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      setUser(extractUser(token));
    } catch {
      localStorage.removeItem("token");
    }
  }, []);

  // تسجيل الدخول
  const login = (token: string) => {
    console.log("Logging in with token:", token);
    localStorage.setItem("token", token);
     const token1 = localStorage.getItem("token");
     console.log("Token in localStorage after login:", token1);
    setUser(extractUser(token));
  };

  // تسجيل الخروج
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
