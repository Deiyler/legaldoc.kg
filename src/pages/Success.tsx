import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Home } from 'lucide-react';
import { DocumentFormData, DocumentType } from '../types';
import { generatePDF } from '../utils/pdfGenerator';
import { documentTemplates } from '../data/mockData';
import Footer from '../components/Footer'; // Поддержка темы через Footer

export default function Success() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<DocumentFormData | null>(null);
  const [documentType, setDocumentType] = useState<DocumentType | null>(null);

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

    generatePDF(savedDocumentType as DocumentType, parsedFormData);
  }, [navigate]);

  const handleDownloadAgain = () => {
    if (documentType && formData) {
      generatePDF(documentType, formData);
    }
  };

  const handleGoHome = () => {
    localStorage.removeItem('documentFormData');
    localStorage.removeItem('documentType');
    navigate('/');
  };

  const template = documentTemplates.find((t) => t.id === documentType);

  if (!formData || !documentType || !template) return null;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col">
      <div className="flex-grow flex items-center justify-center py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 md:p-12 text-center transition-colors duration-300">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>

            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Оплата успешно выполнена!
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
              Ваш документ "{template.title}" был успешно сформирован и загружен.
            </p>

            <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-6 mb-8 text-left transition-colors duration-300">
              <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
                Детали заказа:
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Тип документа:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{template.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">ФИО:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Дата:</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {new Date(formData.date).toLocaleDateString('ru-RU')}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-600">
                  <span className="text-slate-600 dark:text-slate-300">Сумма оплаты:</span>
                  <span className="font-bold text-slate-900 dark:text-white text-lg">
                    {template.price} ₽
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleDownloadAgain}
                className="w-full px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-300 transition-colors duration-300 font-semibold flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Скачать документ повторно
              </button>

              <button
                onClick={handleGoHome}
                className="w-full px-6 py-4 bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-300 font-semibold flex items-center justify-center"
              >
                <Home className="w-5 h-5 mr-2" />
                Вернуться на главную
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-600">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Если у вас возникли вопросы или проблемы с документом, пожалуйста,
                свяжитесь с нашей службой поддержки.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
