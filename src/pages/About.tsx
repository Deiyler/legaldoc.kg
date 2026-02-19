import Footer from '../components/Footer';

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            О сайте
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Немного о сайте
          </p>
        </div>

        {/* Основной блок */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Текст */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                О чем сайт?
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                 <span className="font-semibold">LegalDoc</span> — это удобный онлайн-сервис
  для работы с PDF-файлами. Мы помогаем пользователям быстро создавать,
  редактировать и скачивать готовые документы.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
  Сервис позволяет формировать документы в формате PDF без сложных настроек
  и дополнительных программ. Всё работает прямо в браузере — быстро и удобно.
</p>
             <p className="text-slate-600 dark:text-slate-300">
  Наша цель — сделать работу с PDF максимально простой и доступной для каждого пользователя.
</p>
            </div>

            {/* Аватары */}
            <div className="flex flex-col sm:flex-row gap-8 justify-center">

              <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-6 text-center w-64">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-4xl font-bold text-slate-700 dark:text-slate-200">
                  ZN
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Зайцев Никита
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Со-основатель проекта
                </p>
              </div>

              <div className="bg-slate-100 dark:bg-slate-700 rounded-xl p-6 text-center w-64">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-4xl font-bold text-slate-700 dark:text-slate-200">
                  KV
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Ким Владислав
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Со-основатель проекта
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Почему LegalDoc */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-10 mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-10 text-center">
            Почему LegalDoc?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div>
              <div className="w-14 h-14 bg-slate-900 text-white rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Простота
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Минимум сложных форм и терминов. Заполняете данные —
                получаете готовый документ.
              </p>
            </div>

            <div>
              <div className="w-14 h-14 bg-slate-900 text-white rounded-xl flex items-center
              justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Экономия времени
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Документы формируются за несколько минут без визитов к юристам.
              </p>
            </div>

            <div>
              <div className="w-14 h-14 bg-slate-900 text-white rounded-xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Доступность
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm">
                Понятный сервис, доступный каждому, независимо от опыта.
              </p>
            </div>

          </div>
        </div>

        {/* Наша цель */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Наша цель
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Сделать юридические документы простыми, понятными и доступными каждому.
            Мы продолжаем развивать LegalDoc и добавлять новые возможности.
          </p>
        </div>

      </div>

      <Footer />
    </div>
  );
}