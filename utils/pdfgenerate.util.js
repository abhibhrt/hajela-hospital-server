import pdf from 'html-pdf-node';
import pdfTemplate from '../static/pdf-template.js';

export async function generateAppointmentPDF(data) {
  const { name, phone, email, date, type } = data;

  const formattedDate = new Date(date).toLocaleString('en-IN', {
    dateStyle: 'full',
  });

  const html = pdfTemplate({ name, phone, email, formattedDate, type });

  const options = {
    format: 'A4',
    printBackground: true,
    margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  };

  const file = { content: html };
  const pdfBuffer = await pdf.generatePdf(file, options);

  return pdfBuffer;
}