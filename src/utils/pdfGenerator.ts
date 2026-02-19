// src/utils/pdfGenerator.ts
import html2pdf from "html2pdf.js";
import { DocumentFormData, DocumentType } from "../types";
import { documentContentTemplates } from "../data/mockData";

export const generatePDF = (
  documentType: DocumentType,
  formData: DocumentFormData
): void => {
  const template = documentContentTemplates[documentType]
    .replace(/\[ФИО\]/g, formData.fullName)
    .replace(/\[Паспорт\]/g, formData.passportNumber)
    .replace(/\[ИНН\]/g, formData.inn)
    .replace(/\[Адрес\]/g, formData.address)
    .replace(/\[Дата\]/g, formData.date)

    .replace(/\[Условия договора\]/g, formData.documentContent)
    .replace(/\[Условия иска\]/g, formData.documentContent)
    .replace(/\[Условия доверенности\]/g, formData.documentContent)

    // ✅ ДОБАВИЛ ПОДПИСИ
    .replace(/\[Подпись1\]/g, formData.signature1)
    .replace(/\[Подпись2\]/g, formData.signature2);

  const container = document.createElement("div");
  container.style.padding = "40px";
  container.style.fontFamily = "Times New Roman";
  container.style.fontSize = "14px";
  container.style.color = "#000";
  container.style.whiteSpace = "pre-line";
  container.innerText = template;

  html2pdf()
    .from(container)
    .set({
      margin: 15,
      filename: `${documentType}_${formData.fullName}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    })
    .save();
};

export const getDocumentPreviewText = (
  documentType: DocumentType,
  formData: DocumentFormData
): string => {
  return documentContentTemplates[documentType]
    .replace(/\[ФИО\]/g, formData.fullName)
    .replace(/\[Паспорт\]/g, formData.passportNumber)
    .replace(/\[ИНН\]/g, formData.inn)
    .replace(/\[Адрес\]/g, formData.address)
    .replace(/\[Дата\]/g, formData.date)

    .replace(/\[Условия договора\]/g, formData.documentContent)
    .replace(/\[Условия иска\]/g, formData.documentContent)
    .replace(/\[Условия доверенности\]/g, formData.documentContent)

    // ✅ ДОБАВИЛ ПОДПИСИ В PREVIEW
    .replace(/\[Подпись1\]/g, formData.signature1)
    .replace(/\[Подпись2\]/g, formData.signature2);
};
