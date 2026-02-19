export type DocumentType =
  | 'contract'
  | 'lawsuit'
  | 'power-of-attorney'
  | 'complaint'
  | 'receipt'
  | 'act'
  | 'nda'
  | 'employment-contract'
  | 'claim';

export interface DocumentFormData {
  fullName: string;
  passportNumber: string;
  inn: string;
  address: string;
  date: string;
  documentContent: string;
  agreeToTerms: boolean;

  // ✅ ДОБАВЛЕНО ДЛЯ ПОДПИСЕЙ
  signature1: string;
  signature2: string;
}

export interface DocumentTemplate {
  id: DocumentType;
  title: string;
  description: string;
  price: number;
  icon: string;
}

export interface GeneratedDocument {
  type: DocumentType;
  data: DocumentFormData;
  createdAt: string;
}
