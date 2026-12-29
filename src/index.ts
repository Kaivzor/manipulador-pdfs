import { pageTemplate } from "./template.js";

import { AppError } from "../errors/app-error.js";
import { ERROR_CODES } from "../errors/error-code.js";

import { getEmployeeById } from "../employee/employee-registry.js";

import { readPdf } from "../PDF/pdfReader.js";
import { writePdf } from "../PDF/pdfWriter.js";

import { loadSignature } from "../signatures/signatureLoader.js";
import { composeSignature } from "../signatures/signatureComposer.js";
import { insertSignature } from "../signatures/signatureEngine.js";

async function main() {

  // Recebe os argumentos
  const [
    inputPath,
    upperEmployeeId,
    lowerEmployeeId,
    outputPath
  ] = process.argv.slice(2);

  // Valida os argumentos
  if (
    !inputPath ||
    !upperEmployeeId ||
    !lowerEmployeeId ||
    !outputPath
  ) {
    throw new AppError(
      ERROR_CODES.INPUT_MISSING,
      "INPUT_VALIDATION",
      "Argumentos insuficientes para iniciar o processamento."
    );
  }

  // Recupera os funcionários
  const upperEmployee = getEmployeeById(upperEmployeeId);
  const lowerEmployee = getEmployeeById(lowerEmployeeId);

  if (!upperEmployee || !lowerEmployee) {
    throw new AppError(
      ERROR_CODES.EMPLOYEE_NOT_FOUND,
      "EMPLOYEE_LOOKUP",
      "Um ou mais funcionários não foram encontrados."
    );
  }

  if (!upperEmployee.active || !lowerEmployee.active) {
    throw new AppError(
      ERROR_CODES.EMPLOYEE_NOT_FOUND,
      "EMPLOYEE_VALIDATION",
      "Um ou mais funcionários estão inativos."
    );
  }

  // Lê e valida o documento
  const { pdf, page } = await readPdf(
    inputPath,
    {
      expectedPages: 1,
      expectedDimensions: {
        width: pageTemplate.pageWidth,
        height: pageTemplate.pageHeight
      },
      tolerance: 2
    }
  );

  // Carrega as assinaturas
  const upperImage = await loadSignature(
    pdf,
    upperEmployee.signaturePath
  );

  const lowerImage = await loadSignature(
    pdf,
    lowerEmployee.signaturePath
  );

  // Prepara as composições
  const upperComposition = await composeSignature(
    pdf,
    upperEmployee,
    upperImage
  );

  const lowerComposition = await composeSignature(
    pdf,
    lowerEmployee,
    lowerImage
  );

  // Insere as composições
  insertSignature(
    page,
    upperComposition,
    pageTemplate.signatureAreas.upper
  );

  insertSignature(
    page,
    lowerComposition,
    pageTemplate.signatureAreas.lower
  );

  // Exporta
  await writePdf(pdf, outputPath);

  console.log("PDF assinado com sucesso!");
  console.log(`Assinatura superior: ${upperEmployee.name}`);
  console.log(`Assinatura inferior: ${lowerEmployee.name}`);
  console.log(`Arquivo gerado: ${outputPath}`);
}


// Tratamento centralizado de erros
main().catch((error: unknown) => {

  if (error instanceof AppError) {

    console.error("\nFALHA NO PROCESSAMENTO");
    console.error(`Código: ${error.code}`);
    console.error(`Etapa: ${error.stage}`);
    console.error(`Descrição: ${error.message}`);

  } else {

    console.error("\nERRO NÃO CLASSIFICADO");
    console.error(error);

  }

  process.exitCode = 1;

});