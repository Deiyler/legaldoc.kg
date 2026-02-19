import { Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen transition-colors duration-500">
      {/* Основной контент центрируется */}
      <div className="flex-grow flex items-center justify-center px-4">
        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl shadow-xl p-10 max-w-md w-full text-center transition-colors duration-300">
          {/* Иконка */}
          <div className="w-16 h-16 mx-auto mb-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-slate-900 dark:text-white" />
          </div>

          {/* Заголовок */}
          <h1 className="text-6xl font-bold text-slate-900 dark:text-white mb-2">
            404
          </h1>

          {/* Описание */}
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            Такой страницы не существует или она была удалена
          </p>

          {/* Кнопка возврата на главную */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg
              bg-slate-900 text-white
              dark:bg-white dark:text-slate-900
              hover:bg-slate-800 dark:hover:bg-slate-300
              transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Вернуться на главную
          </Link>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
