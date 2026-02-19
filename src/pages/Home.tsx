import { useNavigate } from "react-router-dom";
import { FileText, Scale, FileSignature } from "lucide-react";
import { documentTemplates } from "../data/mockData";
import { DocumentType } from "../types";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const iconMap = {
  FileText,
  Scale,
  FileSignature,
};

export default function Home() {
  const navigate = useNavigate();
  const { isAuth } = useAuth();

  const handleSelectDocument = (type: DocumentType) => {
    if (!isAuth) {
      navigate("/login");
      return;
    }
    navigate(`/form/${type}`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            LegalDoc
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Создавайте юридические документы онлайн за несколько минут.
          </p>
        </div>

        {/* 🔐 БЛОК АВТОРИЗАЦИИ */}
        {!isAuth && (
          <div className="mb-16">
            <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-8 text-center shadow-lg max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Войдите, чтобы создать документ
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Регистрация займёт меньше минуты
              </p>

              <div className="flex justify-center gap-4 flex-wrap">
                <Link
                  to="/login"
                  className="px-6 py-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-300 transition font-medium"
                >
                  Войти
                </Link>

                <Link
                  to="/register"
                  className="px-6 py-3 border border-slate-900 dark:border-white text-slate-900 dark:text-white rounded-lg hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition font-medium"
                >
                  Регистрация
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Карточки документов */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {documentTemplates.map((template) => {
            const Icon = iconMap[template.icon as keyof typeof iconMap];
            return (
              <div
                key={template.id}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-8">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-slate-700 dark:text-slate-200" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {template.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 mb-6 min-h-[60px]">
                    {template.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-slate-900 dark:text-white">
                      {template.price} ₽
                    </span>

                    <button
                      onClick={() => handleSelectDocument(template.id)}
                      className={`px-6 py-3 rounded-lg font-medium transition-colors duration-300
                        ${
                          isAuth
                            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-300"
                            : "bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-400 dark:hover:bg-slate-500"
                        }`}
                    >
                      Создать
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Как это работает */}
        <div className="bg-white dark:bg-slate-800 text-black dark:text-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Как это работает?
          </h2>
          <p className="text-center">
            Создавайте юридические документы онлайн за несколько минут.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step}
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {step === 1 && "Выберите документ"}
                  {step === 2 && "Заполните форму"}
                  {step === 3 && "Оплатите"}
                  {step === 4 && "Скачайте PDF"}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {step === 1 && "Выберите нужный тип документа"}
                  {step === 2 && "Введите персональные данные"}
                  {step === 3 && "Безопасная оплата онлайн"}
                  {step === 4 && "Получите готовый документ"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
