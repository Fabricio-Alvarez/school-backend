import ExcelJS from "exceljs";
import PDFDocument from "pdfkit";
import { VisitRecord } from "@prisma/client";

const columns = [
  "Número de identificación",
  "Primer nombre",
  "Segundo nombre",
  "Primer apellido",
  "Segundo apellido",
  "Motivo de la visita",
  "Fecha y hora de ingreso",
];

export async function buildExcel(visits: VisitRecord[]): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Informe de visitas");
  worksheet.columns = columns.map((header) => ({ header, width: 28 }));

  visits.forEach((visit) => {
    worksheet.addRow([
      visit.identificationNumber,
      visit.firstName,
      visit.middleName ?? "",
      visit.firstLastName,
      visit.secondLastName ?? "",
      visit.visitReason,
      visit.entryDateTime.toISOString().replace("T", " ").replace("Z", ""),
    ]);
  });

  return Buffer.from(await workbook.xlsx.writeBuffer());
}

export function buildPdf(visits: VisitRecord[]): Promise<Buffer> {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 30, size: "A4" });
    const chunks: Buffer[] = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));

    doc.fontSize(16).text("Informe de visitas", { align: "center" });
    doc.moveDown();
    doc.fontSize(10).text(columns.join(" | "));
    doc.moveDown(0.6);

    visits.forEach((visit) => {
      const row = [
        visit.identificationNumber,
        visit.firstName,
        visit.middleName ?? "-",
        visit.firstLastName,
        visit.secondLastName ?? "-",
        visit.visitReason,
        visit.entryDateTime.toISOString().replace("T", " ").replace("Z", ""),
      ];
      doc.text(row.join(" | "));
      doc.moveDown(0.3);
    });

    doc.end();
  });
}
