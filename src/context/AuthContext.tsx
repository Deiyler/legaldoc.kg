import { createContext, useContext, useEffect, useState } from "react";

type UserData = {
  email: string;
  password: string;
};

type AuthContextType = {
  isAuth: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuth, setIsAuth] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem("auth") === "true";
    const savedEmail = localStorage.getItem("currentUserEmail");

    setIsAuth(auth);
    setUserEmail(savedEmail);
  }, []);

  const register = (email: string, password: string): boolean => {
    const userData: UserData = { email, password };

    // сохраняем аккаунт
    localStorage.setItem("userAccount", JSON.stringify(userData));

    // автоматически логиним
    localStorage.setItem("auth", "true");
    localStorage.setItem("currentUserEmail", email);

    setIsAuth(true);
    setUserEmail(email);

    return true;
  };

  const login = (email: string, password: string): boolean => {
    const savedUser = localStorage.getItem("userAccount");

    if (!savedUser) return false;

    const userData: UserData = JSON.parse(savedUser);

    if (userData.email === email && userData.password === password) {
      localStorage.setItem("auth", "true");
      localStorage.setItem("currentUserEmail", email);

      setIsAuth(true);
      setUserEmail(email);

      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("currentUserEmail");

    setIsAuth(false);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider value={{ isAuth, userEmail, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
