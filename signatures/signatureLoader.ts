import fs from "node:fs/promises";

import {
  PDFDocument,
  PDFImage
} from "pdf-lib";

import { AppError } from "../errors/app-error.js";
import { ERROR_CODES } from "../errors/error-code.js";

export async function loadSignature(
  pdf: PDFDocument,
  imagePath: string
): Promise<PDFImage> {

  // 1. Verifica se a imagem existe
  try {
    await fs.access(imagePath);
  } catch {
    throw new AppError(
      ERROR_CODES.SIGNATURE_MISSING,
      "SIGNATURE_LOADING",
      `Assinatura não encontrada: ${imagePath}`
    );
  }

  // 2. Lê e incorpora a imagem ao PDF
  try {
    const imageBytes = await fs.readFile(imagePath);

    const signature = await pdf.embedPng(imageBytes);

    return signature;

  } catch {
    throw new AppError(
      ERROR_CODES.IMAGE_INVALID,
      "SIGNATURE_LOADING",
      `Não foi possível carregar a imagem: ${imagePath}`
    );
  }
}