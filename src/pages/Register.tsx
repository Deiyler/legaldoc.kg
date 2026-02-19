import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState("");

  // Показ / скрытие пароля
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const validatePassword = (password: string) => {
    const minLength = password.length >= 7;
    const digits = (password.match(/\d/g) || []).length >= 2;
    const special = /[!@#$%^&*]/.test(password);

    if (!minLength) return "Пароль должен быть минимум 7 символов";
    if (!digits) return "Пароль должен содержать минимум 2 цифры";
    if (!special) return "Пароль должен содержать 1 спецсимвол (!@#$%^&*)";

    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== repeatPassword) {
      setError("Пароли не совпадают");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setError("");

    // ✅ РЕГИСТРАЦИЯ (сохранение в localStorage)
    const success = register(email, password);

    if (!success) {
      setError("Ошибка регистрации");
      return;
    }

    navigate("/");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-white transition";

  const passwordWrapperClass = "relative flex items-center";

  const toggleButtonClass =
    "absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-500 flex items-center justify-center px-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-2">
          Регистрация
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-center mb-6">
          Создайте аккаунт для работы с документами
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Пароль
            </label>
            <div className={passwordWrapperClass}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className={toggleButtonClass}
              >
                {showPassword ? "Скрыть" : "Показать"}
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Минимум 7 символов, 2 цифры и 1 спецсимвол
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Повторите пароль
            </label>
            <div className={passwordWrapperClass}>
              <input
                type={showRepeatPassword ? "text" : "password"}
                value={repeatPassword}
                onChange={(e) => setRepeatPassword(e.target.value)}
                required
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowRepeatPassword((prev) => !prev)}
                className={toggleButtonClass}
              >
                {showRepeatPassword ? "Скрыть" : "Показать"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-300 transition-colors font-medium"
          >
            Зарегистрироваться
          </button>
        </form>

        <p className="text-center text-sm text-slate-600 dark:text-slate-300 mt-6">
          Уже есть аккаунт?{" "}
          <Link
            to="/login"
            className="font-medium text-slate-900 dark:text-white hover:underline"
          >
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
