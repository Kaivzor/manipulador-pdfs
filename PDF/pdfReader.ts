import fs from "node:fs/promises";

import {
  PDFDocument
} from "pdf-lib";

import { AppError } from "../errors/app-error.js";
import { ERROR_CODES } from "../errors/error-code.js";

interface PdfDimensions {
  width: number;
  height: number;
}

interface PdfValidationConfig {
  expectedPages: number;
  expectedDimensions: PdfDimensions;
  tolerance?: number;
}

export async function readPdf(
  inputPath: string,
  config: PdfValidationConfig
) {
  // 1. Verifica a existência do arquivo
  try {
    await fs.access(inputPath);
  } catch {
    throw new AppError(
      ERROR_CODES.INPUT_MISSING,
      "PDF_INPUT",
      `Arquivo não encontrado: ${inputPath}`
    );
  }

  // 2. Lê os dados binários
  let originalBytes: Buffer;

  try {
    originalBytes = await fs.readFile(inputPath);
  } catch {
    throw new AppError(
      ERROR_CODES.INPUT_MISSING,
      "PDF_INPUT",
      "Não foi possível ler o arquivo PDF."
    );
  }

  // 3. Abre o documento
  let pdf: PDFDocument;

  try {
    pdf = await PDFDocument.load(originalBytes);
  } catch {
    throw new AppError(
      ERROR_CODES.PDF_INVALID,
      "PDF_READING",
      "O arquivo não é um PDF válido ou não pôde ser interpretado."
    );
  }

  // 4. Verifica a quantidade de páginas
  const pages = pdf.getPages();

  if (pages.length !== config.expectedPages) {
    throw new AppError(
      ERROR_CODES.PDF_INVALID,
      "PDF_VALIDATION",
      `Quantidade de páginas incompatível: ${pages.length}.`
    );
  }

  // 5. Verifica as dimensões
  const page = pages[0];
  const { width, height } = page.getSize();

  const tolerance = config.tolerance ?? 2;

  const dimensionsMatch =
    Math.abs(width - config.expectedDimensions.width) <= tolerance &&
    Math.abs(height - config.expectedDimensions.height) <= tolerance;

  if (!dimensionsMatch) {
    throw new AppError(
      ERROR_CODES.PDF_DIMENSION_MISMATCH,
      "PDF_VALIDATION",
      `Dimensões incompatíveis: ${width.toFixed(1)} x ${height.toFixed(1)} pt.`
    );
  }

  // 6. Devolve o documento e a página
  return {
    pdf,
    page
  };
}