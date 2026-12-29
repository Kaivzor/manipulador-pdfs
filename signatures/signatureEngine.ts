import { rgb } from "pdf-lib";
import type { PDFPage, PDFFont } from "pdf-lib";

import type {
  SignatureComposition
} from "./signatureComposer.ts";

import { AppError } from "../errors/app-error.js";
import { ERROR_CODES } from "../errors/error-code.js";

interface SignatureArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Ajusta o tamanho do texto para caber na largura disponível.
function fitTextSize(
  text: string,
  font: PDFFont,
  maxWidth: number,
  initialSize: number
): number {

  let size = initialSize;

  while (
    size > 4 &&
    font.widthOfTextAtSize(text, size) > maxWidth
  ) {
    size -= 0.25;
  }

  return size;
}

export function insertSignature(
  page: PDFPage,
  composition: SignatureComposition,
  area: SignatureArea
): void {

  try {

    const {
      employee,
      signature,
      regularFont,
      boldFont
    } = composition;

// Reserva espaço para os dados cadastrais
const detailsHeight = 18.75;

// Calcula o espaço disponível para a assinatura
const signatureHeight = area.height - detailsHeight;

// Calcula as dimensões proporcionais
const dimensions = signature.scaleToFit(
  area.width,
  signatureHeight
);

// Amplia a assinatura em 2 vezes
const signatureScale = 2;

const finalWidth = dimensions.width * signatureScale;
const finalHeight = dimensions.height * signatureScale;

// Centraliza horizontalmente no carimbo
const signatureX =
  area.x + (area.width - finalWidth) / 2;

// Centraliza verticalmente na região superior
const signatureY =
  area.y + detailsHeight +
  (signatureHeight - finalHeight) / 2;

// 7. Desenha a assinatura
page.drawImage(signature, {
  x: signatureX,
  y: signatureY,
  width: finalWidth,
  height: finalHeight
});
    // Prepara os dados cadastrais
const details = [
  {
    text: employee.name,
    font: boldFont,
    initialSize: 6.5
  },
  {
    text: `Matrícula: ${employee.registration}`,
    font: regularFont,
    initialSize: 5.75
  },
  {
    text: employee.role,
    font: regularFont,
    initialSize: 5.75
  }
];

    // Insere os dados abaixo da assinatura
    details.forEach((detail, index) => {

      const fontSize = fitTextSize(
        detail.text,
        detail.font,
        area.width,
        detail.initialSize
      );

      page.drawText(detail.text, {
        x: area.x,
        y: area.y + 15 - (index * 6.25),
        size: fontSize,
        font: detail.font,
        color: rgb(0, 0, 0)
      });

    });

  } catch (error) {

    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(
      ERROR_CODES.SIGNATURE_INSERTION_FAILED,
      "SIGNATURE_INSERTION",
      error instanceof Error
        ? error.message
        : "Falha ao inserir a composição da assinatura."
    );
  }
}