import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            LegalDoc
          </h4>
          <p className="text-sm">
            Онлайн-сервис генерации юридических документов
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Контакты
          </h4>
          <p className="text-sm">Телефон: +996 552 428 006</p>
          <p className="text-sm">Телефон: +966 557 834 141</p>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
            Документы
          </h4>

          <Link to="/privacy" className="text-sm hover:underline block">
            Политика конфиденциальности
          </Link>
          <Link to="/terms"className="text-sm hover:underline cursor-pointer">
            Пользовательское соглашение
          </Link>
        </div>
      </div>

      <div className="w-full border-t border-slate-200 dark:border-slate-700 py-2 text-xs text-center opacity-70">
        © {new Date().getFullYear()} LegalDoc — Все права защищены
      </div>
    </footer>
  );
}
