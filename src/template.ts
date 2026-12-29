export const pageTemplate = {
  pageWidth: 595,
  pageHeight: 842,

  // Área que contém o nome atual, sem apagar o rótulo à esquerda.
  nameAreas: {
    upper: { x: 174, y: 124, width: 190, height: 16 },
    lower: { x: 86, y: 76, width: 230, height: 16 }
  },

  // Assinaturas posicionadas sobre as linhas já existentes.
signatureAreas: {
  upper: {
    x: 414,
    y: 98,
    width: 156,
    height: 52.5
  },

  lower: {
    x: 414,
    y: 50,
    width: 156,
    height: 52.5
  }
},

  // Posição do nome, alinhada à linha cadastral existente.
  namePositions: {
    upper: { x: 177.75, y: 126.5, size: 9 },
    lower: { x: 88.5, y: 78.5, size: 9 }
  }
} as const;
