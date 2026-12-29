import {
  PDFDocument,
  PDFImage,
  PDFFont,
  StandardFonts
} from "pdf-lib";

import type { Employee } from "../employee/employee.ts";

export interface SignatureComposition {
  employee: Employee;
  signature: PDFImage;
  regularFont: PDFFont;
  boldFont: PDFFont;
}

export async function composeSignature(
  pdf: PDFDocument,
  employee: Employee,
  signature: PDFImage
): Promise<SignatureComposition> {

  // 1. Prepara as fontes utilizadas no carimbo
  const regularFont = await pdf.embedFont(
    StandardFonts.Helvetica
  );

  const boldFont = await pdf.embedFont(
    StandardFonts.HelveticaBold
  );

  // 2. Devolve a composição preparada
  return {
    employee,
    signature,
    regularFont,
    boldFont
  };
}