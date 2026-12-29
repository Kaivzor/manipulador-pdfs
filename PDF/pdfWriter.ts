import fs from "node:fs/promises";
import path from "node:path";

import {
  PDFDocument
} from "pdf-lib";

import { AppError } from "../errors/app-error.js";
import { ERROR_CODES } from "../errors/error-code.js";

export async function writePdf(
  pdf: PDFDocument,
  outputPath: string
): Promise<void> {

  try {

    // 1. Converte o documento para bytes
    const outputBytes = await pdf.save();

    // 2. Garante que a pasta de destino exista
    const absolutePath = path.resolve(outputPath);

    await fs.mkdir(
      path.dirname(absolutePath),
      { recursive: true }
    );

    // 3. Grava o documento
    await fs.writeFile(
      absolutePath,
      outputBytes
    );

  } catch {
    throw new AppError(
      ERROR_CODES.PDF_EXPORT_FAILED,
      "PDF_EXPORT",
      `Não foi possível salvar o documento: ${outputPath}`
    );
  }
}