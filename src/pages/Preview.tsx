import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, CreditCard } from 'lucide-react';
import { DocumentFormData, DocumentType } from '../types';
import { getDocumentPreviewText } from '../utils/pdfGenerator';
import { documentTemplates } from '../data/mockData';
import Footer from '../components/Footer'; // Добавим Footer с темой

export default function Preview() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<DocumentFormData | null>(null);
  const [documentType, setDocumentType] = useState<DocumentType | null>(null);
  const [previewText, setPreviewText] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const savedFormData = localStorage.getItem('documentFormData');
    const savedDocumentType = localStorage.getItem('documentType');

    if (!savedFormData || !savedDocumentType) {
      navigate('/');
      return;
    }

    const parsedFormData = JSON.parse(savedFormData);
    setFormData(parsedFormData);
    setDocumentType(savedDocumentType as DocumentType);

    const preview = getDocumentPreviewText(
      savedDocumentType as DocumentType,
      parsedFormData
    );
    setPreviewText(preview);
  }, [navigate]);

  const handlePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      navigate('/success');
    }, 2000);
  };

  const template = documentTemplates.find((t) => t.id === documentType);

  if (!formData || !documentType || !template) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Назад к форме
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 transition-colors duration-300">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Предварительный просмотр
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Проверьте правильность введенных данных
              </p>

              <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-6 border border-slate-200 dark:border-slate-600 transition-colors duration-300">
                <pre className="whitespace-pre-wrap font-mono text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {previewText}
                </pre>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 sticky top-6 transition-colors duration-300">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                Оплата документа
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Документ:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {template.title}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">ФИО:</span>
                  <span className="font-semibold text-slate-900 dark:text-white text-right">
                    {formData.fullName}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-600">
                  <span className="text-lg font-semibold text-slate-900 dark:text-white">
                    Итого:
                  </span>
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">
                    {template.price} ₽
                  </span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-300 transition-all duration-300 font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white dark:border-slate-900 mr-3" />
                    Обработка...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-2" />
                    Оплатить и скачать
                  </>
                )}
              </button>

              <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg transition-colors duration-300">
                <div className="flex items-start">
                  <Download className="w-5 h-5 text-slate-600 dark:text-slate-300 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">
                      Что происходит после оплаты?
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      После успешной оплаты документ автоматически загрузится в формате PDF. Вы также сможете скачать его повторно на следующей странице.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Защищенная оплата. Ваши данные в безопасности.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Футер */}
      <Footer />
    </div>
  );
}
