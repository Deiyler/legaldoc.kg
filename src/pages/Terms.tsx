import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer';

export default function Terms() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col">
      <div className="flex-grow py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Вернуться на главную
          </button>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 md:p-12 transition-colors duration-300">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Пользовательское соглашение LegalDoc
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mb-8">
              Последнее обновление: февраль 2026 года
            </p>

            <div className="prose prose-sm max-w-none text-slate-700 dark:text-slate-200 space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  1. Общие положения
                </h2>
                <p>
                  Настоящее Пользовательское соглашение (далее – "Соглашение") регулирует порядок использования сервиса LegalDoc ("Сервис", "мы", "Компания").
                  Используя Сервис, вы соглашаетесь с условиями данного Соглашения.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  2. Предмет Соглашения
                </h2>
                <p>
                  Сервис LegalDoc позволяет пользователям быстро создавать PDF-документы путем заполнения простой формы.
                  Все документы генерируются автоматически, после чего пользователь может скачать их за установленную плату.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  3. Права и обязанности пользователя
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Использовать Сервис для создания документов только в законных целях.</li>
                  <li>Предоставлять достоверные и актуальные данные при заполнении форм.</li>
                  <li>Не нарушать права третьих лиц и действующее законодательство.</li>
                  <li>Сохранять конфиденциальность своей учетной информации (если она есть).</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  4. Права и обязанности LegalDoc
                </h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Обеспечивать корректную работу Сервиса и своевременную генерацию документов.</li>
                  <li>Хранить и защищать данные пользователей в рамках политики конфиденциальности.</li>
                  <li>Вносить изменения в функционал и условия Сервиса с уведомлением пользователей.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  5. Ограничение ответственности
                </h2>
                <p>
                  Компания не несет ответственность за последствия использования сгенерированных документов, включая юридические и финансовые последствия.
                  Пользователь использует документы на свой страх и риск.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  6. Оплата и генерация документов
                </h2>
                <p>
                  Стоимость каждого сгенерированного PDF-документа указана на сайте.
                  Оплата производится через интегрированные платежные системы, после чего документ становится доступен для скачивания.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  7. Изменения Соглашения
                </h2>
                <p>
                  Мы оставляем за собой право вносить изменения в настоящее Соглашение в любое время.
                  Обновленная версия публикуется на сайте с указанием даты последнего обновления.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  8. Контактная информация
                </h2>
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg transition-colors duration-300">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">
                    ООО "LegalDoc"
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">Email: legaldocSupport.kg@gmail.com</p>
                  <p className="text-slate-600 dark:text-slate-300">Телефон: +996 552 428 006, +966 557 834 141</p>
                </div>
              </section>

              <section className="pt-8 border-t border-slate-200 dark:border-slate-600">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Используя Сервис, вы подтверждаете согласие с настоящим Пользовательским соглашением.
                  Если вы не согласны с любым пунктом, пожалуйста, не используйте Сервис.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
