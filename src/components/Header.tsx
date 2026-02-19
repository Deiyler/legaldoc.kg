import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [dark, setDark] = useState(true);
  const { isAuth, logout } = useAuth();

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-700 px-8 py-3 flex items-center justify-between shadow-sm">
      {/* Логотип */}
      <h1 className="text-3xl font-extrabold text-white tracking-tight select-none">
        LegalDoc
      </h1>

      {/* Навигация */}
      <nav className="flex items-center gap-6 text-slate-300 text-sm font-medium">
        <Link
          to="/"
          className="relative px-2 py-1 hover:text-white transition"
        >
          Главная
        </Link>

        <Link
          to="/about"
          className="relative px-2 py-1 hover:text-white transition"
        >
          О нас
        </Link>

        {/* Auth кнопки */}
        {!isAuth ? (
          <>
            <Link
              to="/login"
              className="px-3 py-1 hover:text-white transition"
            >
              Войти
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 bg-white text-slate-900 rounded-lg hover:bg-slate-200 transition font-medium"
            >
              Регистрация
            </Link>
          </>
        ) : (
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-medium"
          >
            Выйти
          </button>
        )}

        {/* Переключатель темы */}
        <button
          onClick={() => setDark(!dark)}
          className="ml-2 flex items-center gap-2 text-slate-300 hover:text-white transition focus:outline-none"
          aria-label="Переключить тему"
          type="button"
        >
          <span className="text-lg">{dark ? "☀️" : "🌙"}</span>
          <span className="text-sm select-none">
            {dark ? "Светлый" : "Тёмный"}
          </span>
        </button>
      </nav>
    </header>
  );
}

