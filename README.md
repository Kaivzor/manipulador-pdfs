# Assinador PDF — MVP 0.1

Primeiro protótipo do motor de assinatura para o modelo `exemploPaginaCertidao.pdf`.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

## Primeiro teste

Prepare duas imagens PNG com fundo transparente, uma para cada posição. Coloque-as, por exemplo, em `assets/signatures/`.

Execute:

```bash
npm run dev -- "input/exemploPaginaCertidao.pdf" "assets/signatures/superior.png" "assets/signatures/inferior.png" "output/teste-assinado.pdf" "NOME DO ASSINANTE SUPERIOR" "NOME DO ASSINANTE INFERIOR"
```

## O que este protótipo faz

1. Abre o PDF de entrada.
2. Confere se ele tem uma página e dimensões A4.
3. Substitui os nomes impressos nas duas posições.
4. Sobrepõe duas imagens PNG nas áreas de assinatura.
5. Salva uma nova cópia, sem alterar o original.

## Limitações intencionais desta versão

- Ainda não há interface gráfica.
- Ainda não há cadastro persistente de funcionários.
- Ainda não há processamento em lote.
- As coordenadas são uma calibração inicial e precisam ser ajustadas com as assinaturas de teste.
- O protótipo não valida a autenticidade jurídica da assinatura: ele insere imagens de assinatura visual.
- A fonte usada para os nomes é Helvetica. A escolha tipográfica será refinada para reproduzir o modelo com fidelidade.

## Coordenadas

As medidas estão em pontos PDF, com origem no canto inferior esquerdo. O modelo de referência tem página A4 de 595 x 842 pontos. As áreas estão centralizadas no arquivo `src/template.ts`.

## Próxima etapa

Adicionar uma assinatura PNG de teste, gerar a primeira saída e comparar visualmente o resultado com o PDF original. Depois disso, calibrar posição, tamanho e proporção das imagens.
