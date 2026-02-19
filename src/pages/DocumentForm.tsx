import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DocumentFormData, DocumentType } from '../types';
import { documentTemplates } from '../data/mockData';

export default function DocumentForm() {
  const { type } = useParams<{ type: DocumentType }>();
  const navigate = useNavigate();
  const template = documentTemplates.find((t) => t.id === type);

  const [formData, setFormData] = useState<DocumentFormData>({
    fullName: '',
    passportNumber: '',
    inn: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    documentContent: '',
    agreeToTerms: false,

    // ✅ ДОБАВИЛ ПОДПИСИ
    signature1: '',
    signature2: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // ==============================
  // 🔹 ВАЛИДАЦИЯ
  // ==============================

  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'fullName':
        if (!/^[А-Яа-яЁё\s-]{5,}$/.test(value))
          return 'Введите корректное ФИО (только буквы)';
        break;

      case 'passportNumber':
        if (!/^\d{4}\s?\d{6}$/.test(value))
          return 'Формат: 0000 000000';
        break;

      case 'inn':
        if (!/^\d{10}|\d{12}$/.test(value))
          return 'ИНН должен содержать 10 или 12 цифр';
        break;

      case 'address':
        if (value.length < 10) return 'Укажите полный адрес';
        break;

      case 'documentContent':
        if (value.length < 20) return 'Описание слишком короткое';
        break;

      // ✅ ВАЛИДАЦИЯ ПОДПИСЕЙ
      case 'signature1':
        if (value.length < 5) return 'Введите подпись (ФИО)';
        break;

      case 'signature2':
        if (value.length < 5) return 'Введите подпись (ФИО)';
        break;
    }
    return '';
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, type, value } = e.target;

    const newValue =
      type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (typeof newValue === 'string') {
      const error = validateField(name, newValue);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const isFormValid =
    Object.values(errors).every((e) => e === '') &&
    formData.fullName &&
    formData.passportNumber &&
    formData.inn &&
    formData.address &&
    formData.documentContent &&
    formData.signature1 &&
    formData.signature2 &&
    formData.agreeToTerms;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid) return;

    localStorage.setItem('documentFormData', JSON.stringify(formData));
    localStorage.setItem('documentType', type || '');
    navigate('/preview');
  };

  if (!template) {
    return <div>Документ не найден</div>;
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border rounded-lg outline-none transition ${
      errors[field]
        ? 'border-red-500 focus:ring-red-500'
        : 'border-slate-300 dark:border-slate-600 focus:ring-slate-900 dark:focus:ring-yellow-400'
    } bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100
    focus:ring-2`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center mb-6 text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Назад
        </button>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">{template.title}</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* ФИО */}
            <div>
              <label className="block font-semibold mb-2">ФИО *</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={inputClass('fullName')}
                placeholder="Иванов Иван Иванович"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Паспорт */}
            <div>
              <label className="block font-semibold mb-2">Паспорт *</label>
              <input
                name="passportNumber"
                value={formData.passportNumber}
                onChange={handleChange}
                className={inputClass('passportNumber')}
                placeholder="0000 000000"
              />
              {errors.passportNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.passportNumber}
                </p>
              )}
            </div>

            {/* ИНН */}
            <div>
              <label className="block font-semibold mb-2">ИНН *</label>
              <input
                name="inn"
                value={formData.inn}
                onChange={handleChange}
                className={inputClass('inn')}
                placeholder="000000000000"
              />
              {errors.inn && (
                <p className="text-red-500 text-sm mt-1">{errors.inn}</p>
              )}
            </div>

            {/* Адрес */}
            <div>
              <label className="block font-semibold mb-2">Адрес *</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={inputClass('address')}
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address}</p>
              )}
            </div>

            {/* Описание */}
            <div>
              <label className="block font-semibold mb-2">
                Содержание документа *
              </label>
              <textarea
                name="documentContent"
                value={formData.documentContent}
                onChange={handleChange}
                rows={5}
                className={inputClass('documentContent')}
              />
              {errors.documentContent && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.documentContent}
                </p>
              )}
            </div>

            {/* ✅ Подпись Сторона 1 */}
            <div>
              <label className="block font-semibold mb-2">
                Подпись (Сторона 1) *
              </label>
              <input
                name="signature1"
                value={formData.signature1}
                onChange={handleChange}
                className={inputClass('signature1')}
                placeholder="ФИО для подписи"
              />
              {errors.signature1 && (
                <p className="text-red-500 text-sm mt-1">{errors.signature1}</p>
              )}
            </div>

            {/* ✅ Подпись Сторона 2 */}
            <div>
              <label className="block font-semibold mb-2">
                Подпись (Сторона 2) *
              </label>
              <input
                name="signature2"
                value={formData.signature2}
                onChange={handleChange}
                className={inputClass('signature2')}
                placeholder="ФИО для подписи"
              />
              {errors.signature2 && (
                <p className="text-red-500 text-sm mt-1">{errors.signature2}</p>
              )}
            </div>

            {/* Чекбокс */}
            <div className="flex items-start">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="mr-3 mt-1"
              />
              <span className="text-sm">Подтверждаю достоверность данных</span>
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-3 rounded-lg font-semibold transition ${
                isFormValid
                  ? 'bg-slate-900 dark:bg-yellow-400 text-white dark:text-black'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              Сформировать документ — {template.price} ₽
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
