import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from '../components/Footer'; // Поддержка темы через Footer

export default function Privacy() {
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
              Политика конфиденциальности
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mb-8">
              Последнее обновление: февраль 2025 года
            </p>

            <div className="prose prose-sm max-w-none text-slate-700 dark:text-slate-200 space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  1. Введение
                </h2>
                <p>
                  ООО "LegalDoc" ("Компания", "мы", "нас" или "наш") уважает
                  конфиденциальность каждого человека. Настоящая Политика
                  конфиденциальности объясняет наши процедуры обработки
                  персональных данных при использовании веб-сайта ЮрДокумент
                  (далее - "Сервис").
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  2. Информация, которую мы собираем
                </h2>
                <p>Мы собираем следующие типы информации:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    <strong>Персональные данные:</strong> ФИО, номер паспорта,
                    ИНН, адрес регистрации, дату
                  </li>
                  <li>
                    <strong>Информация об устройстве:</strong> IP-адрес, тип
                    браузера, операционная система
                  </li>
                  <li>
                    <strong>Данные об использовании:</strong> страницы, которые
                    вы посещали, время и дата посещения
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  3. Использование информации
                </h2>
                <p>Мы используем собираемую информацию для:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Создания и обработки документов</li>
                  <li>Предоставления и улучшения нашего Сервиса</li>
                  <li>Связи с вами по поводу вашего заказа</li>
                  <li>Предотвращения мошенничества и обеспечения безопасности</li>
                  <li>Соответствия законодательным требованиям</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  4. Сохранение данных
                </h2>
                <p>
                  При использовании нашего Сервиса персональные данные хранятся
                  локально в вашем браузере. После завершения сеанса данные
                  могут быть удалены. Мы не передаем ваши данные на внешние
                  серверы без вашего явного согласия.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  5. Защита данных
                </h2>
                <p>
                  Мы применяем строгие меры безопасности для защиты ваших
                  персональных данных от несанкционированного доступа,
                  изменения, раскрытия или уничтожения. Однако ни один метод
                  передачи через Интернет не является на 100% безопасным.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  6. Файлы cookie
                </h2>
                <p>
                  Наш Сервис может использовать файлы cookie для улучшения
                  пользовательского опыта. Вы можете отключить файлы cookie в
                  настройках вашего браузера, но это может повлиять на
                  функциональность Сервиса.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  7. Права пользователей
                </h2>
                <p>В соответствии с действующим законодательством вы имеете право:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Получить доступ к вашим персональным данным</li>
                  <li>Исправить неточные или неполные данные</li>
                  <li>Запросить удаление ваших данных</li>
                  <li>Возразить против обработки ваших данных</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  8. Третьи лица
                </h2>
                <p>
                  Мы не продаем, не сдаем в аренду и не обмениваем вашу личную
                  информацию с третьими лицами, кроме случаев, когда это
                  требуется по закону или необходимо для выполнения нашего
                  Сервиса.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  9. Изменения политики
                </h2>
                <p>
                  Мы оставляем за собой право обновлять эту Политику
                  конфиденциальности в любое время. Об изменениях будет
                  объявлено путем обновления даты "Последнего обновления" в
                  верхней части этой страницы.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  10. Контактная информация
                </h2>
                <p>
                  Если у вас есть вопросы об этой Политике конфиденциальности
                  или о том, как мы обрабатываем ваши персональные данные,
                  пожалуйста, свяжитесь с нами:
                </p>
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
                  Настоящая Политика конфиденциальности является согласованием
                  между вами и ООО "LegalDoc" в отношении использования
                  Сервиса. Если вы не согласны с какой-либо частью этой
                  Политики, пожалуйста, не используйте наш Сервис.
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
