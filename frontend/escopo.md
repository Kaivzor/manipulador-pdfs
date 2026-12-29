# PROJETO — ASSINADOR DE DOCUMENTOS PDF

**Versão:** 1.0  
**Etapa:** Definição do MVP e início do frontend  
**Status:** Em desenvolvimento  
**Plataforma pretendida:** Aplicação web interna, hospedada em servidor local.

---

## 1. VISÃO GERAL

Desenvolver uma aplicação intuitiva para automatizar a inserção de assinaturas digitalizadas em documentos PDF, permitindo processamento individual ou em lote, conferência visual e organização dos arquivos resultantes.

O objetivo inicial não é construir uma plataforma completa de gestão documental, mas um assinador funcional que reduza o trabalho manual, agilize operações repetitivas e minimize erros de processamento.

O sistema deverá permitir que um operador coloque dezenas de documentos em uma pasta de entrada, atribua os responsáveis pelas assinaturas, processe os arquivos e confira visualmente os resultados.

### Princípio central

O sistema deve refletir o fluxo de trabalho do funcionário, e não sua estrutura interna de programação.

Um usuário sem conhecimento técnico deverá conseguir importar, assinar e conferir documentos sem treinamento especializado.

---

## 2. OBJETIVOS DO MVP

1. Importar documentos PDF individualmente ou em lote.
2. Identificar automaticamente os documentos disponíveis na pasta de entrada.
3. Associar dois funcionários a cada documento.
4. Inserir as respectivas assinaturas digitalizadas nas posições predeterminadas.
5. Permitir atribuições coletivas e exceções individuais.
6. Processar múltiplos documentos sem interromper toda a operação quando um arquivo apresentar erro.
7. Visualizar os documentos processados integralmente.
8. Permitir aprovação ou rejeição após conferência humana.
9. Preservar os documentos originais.
10. Permitir reprocessamento a partir do documento original.
11. Organizar automaticamente os arquivos conforme seu estado.

---

## 3. ESCOPO FUNCIONAL

### 3.1. Entrada de documentos

A pasta `input` será a principal fonte de documentos.

Requisitos:
- Identificação automática de arquivos PDF.
- Importação individual ou em lote.
- Listagem dos arquivos disponíveis.
- Identificação de arquivos já registrados.
- Prevenção contra processamento duplicado acidental.
- Exibição do nome e do estado de cada documento.

A interface poderá oferecer também uma área de seleção ou arrastar e soltar arquivos, desde que isso não substitua a organização centralizada no servidor.

### 3.2. Cadastro de funcionários

Cada funcionário terá:
- Nome completo.
- Matrícula.
- Função ou cargo.
- Imagem de assinatura em PNG.

Regras:
- As assinaturas serão previamente digitalizadas.
- A qualidade e a preparação dos PNGs serão tratadas separadamente.
- Os funcionários disponíveis poderão variar conforme o documento.
- O sistema deverá permitir selecionar os responsáveis sem editar manualmente as imagens.

### 3.3. Associação das assinaturas

Cada documento deverá receber exatamente duas assinaturas.

Regras atuais:
- A primeira assinatura poderá pertencer a um entre três funcionários.
- A segunda assinatura pertencerá ao responsável padrão, com possibilidade de substituição.
- Os responsáveis poderão variar entre documentos.
- O usuário poderá atribuir funcionários a grupos de documentos e realizar exceções individuais.

### 3.4. Posicionamento das assinaturas

As assinaturas possuem posições predeterminadas no documento.

Decisões já estabelecidas:
- As imagens devem aparecer à direita do nome impresso de cada funcionário.
- Nome e assinatura devem permanecer na mesma linha de assinatura.
- As posições horizontais devem ser ajustadas no template.
- A configuração das coordenadas deve permanecer separada da lógica de inserção das imagens.
- A estrutura deverá permitir ajustes futuros sem reescrever o mecanismo de processamento.

O posicionamento será definido por configuração, mantendo a lógica de processamento independente do layout específico.

### 3.5. Processamento

O sistema deverá oferecer:
- Processamento individual.
- Processamento em lote.
- Acompanhamento do progresso.
- Identificação de sucessos e falhas.
- Relatório por documento.
- Isolamento de erros: uma falha individual não poderá interromper os demais arquivos.

O processamento deverá acontecer no servidor.

### 3.6. Conferência

A conferência será realizada pelo próprio responsável pela assinatura.

O sistema deverá oferecer:
- Visualização integral do PDF.
- Navegação entre páginas.
- Zoom.
- Conferência do posicionamento das assinaturas.
- Aprovação.
- Rejeição.
- Possibilidade de reprocessamento.

A responsabilidade pela conferência do texto, data, formatação e demais informações permanece com quem assina.

Não haverá, no MVP, uma etapa separada de revisão por outro funcionário.

### 3.7. Reprocessamento

O documento original deverá permanecer intacto.

Em caso de erro:
- O usuário poderá solicitar novo processamento.
- O sistema utilizará novamente o PDF original.
- A versão anterior não deverá ser sobrescrita silenciosamente.
- As tentativas de processamento deverão ser identificáveis.

### 3.8. Organização dos arquivos

Estrutura inicial sugerida:

- `input/` — documentos aguardando processamento.
- `processing/` — documentos em processamento.
- `output/` — documentos processados aguardando conferência.
- `approved/` — documentos aprovados.
- `rejected/` — documentos rejeitados.
- `originals/` — preservação dos documentos originais.
- `signatures/` — imagens das assinaturas.
- `logs/` — registros técnicos e operacionais.

A implementação poderá ajustar a estrutura física, desde que preserve essa organização lógica.

Documentos rejeitados não deverão ser apagados automaticamente.

---

## 4. INTERFACE E EXPERIÊNCIA DO USUÁRIO

### Diretriz visual

Desenvolver uma interface profissional, limpa, intuitiva e funcional.

Evitar excesso de menus, informações técnicas e telas desnecessárias.

### Módulos previstos

**1. Dashboard**
- Quantidade de documentos na entrada.
- Quantidade processada.
- Documentos aguardando conferência.
- Documentos aprovados.
- Documentos rejeitados ou com erro.
- Acesso rápido às operações principais.

**2. Documentos**
- Listagem dos arquivos.
- Pesquisa e filtros.
- Seleção individual ou múltipla.
- Atribuição de funcionários.
- Processamento em lote.

**3. Conferência**
- Visualizador PDF.
- Identificação dos responsáveis.
- Aprovação e rejeição.
- Reprocessamento.

**4. Funcionários**
- Cadastro.
- Edição.
- Matrícula e função.
- Gerenciamento das imagens de assinatura.

**5. Configurações**
- Templates.
- Coordenadas das assinaturas.
- Preferências de processamento.
- Organização das pastas.

### Fluxo principal de utilização

1. O operador disponibiliza os PDFs na pasta de entrada.
2. O sistema identifica os arquivos.
3. O operador seleciona os documentos.
4. Atribui os dois funcionários responsáveis.
5. Inicia o processamento.
6. O sistema gera os PDFs assinados.
7. O operador abre e confere cada resultado.
8. Aprova ou rejeita.
9. O sistema organiza os arquivos finais.

---

## 5. ARQUITETURA E TECNOLOGIAS

### Frontend
- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- Lucide React.
- PDF.js para visualização dos documentos.

### Backend
- Node.js.
- TypeScript.
- pdf-lib para manipulação dos PDFs.

### Infraestrutura
- Servidor local.
- Acesso através de navegadores na rede interna.
- Armazenamento centralizado.
- Processamento no servidor.

### Banco de dados
A escolha entre SQLite e PostgreSQL permanece pendente.

O sistema deverá manter separação entre interface, regras de negócio, processamento e armazenamento.

### Empacotamento futuro
A possibilidade de utilizar Electron para distribuir uma versão desktop deverá ser preservada, mas não constitui requisito do MVP.

---

## 6. PRINCÍPIOS TÉCNICOS

1. Preservação integral dos documentos originais.
2. Separação entre frontend e backend.
3. Separação entre configuração de layout e lógica de processamento.
4. Componentes visuais reutilizáveis.
5. Código organizado por responsabilidades.
6. Processamento independente por documento.
7. Identificação individual das tentativas de processamento.
8. Tratamento adequado de erros.
9. Prevenção de duplicidade acidental.
10. Possibilidade de expansão sem reconstrução integral do sistema.

---

## 7. FUNCIONALIDADES FORA DO ESCOPO ATUAL

Adiar até que exista necessidade concreta:

- Autenticação e login.
- Hierarquia de permissões.
- Gestão de múltiplos perfis.
- Aprovações por terceiros.
- Automação de envio aos clientes.
- Integração com plataformas externas.
- Gestão documental completa.
- Automação de cadeias administrativas.

A arquitetura deverá evitar dependências desnecessárias de um único usuário, mas essas funcionalidades não serão implementadas agora.

---

## 8. ETAPAS DE DESENVOLVIMENTO

### Fase 1 — Identidade visual e estrutura
- Definir identidade visual.
- Configurar React.
- Criar estrutura de pastas.
- Desenvolver sidebar e navegação.
- Construir Dashboard inicial.

### Fase 2 — Ambiente documental
- Listagem de PDFs.
- Filtros.
- Status.
- Seleção individual e em lote.
- Dados simulados.

### Fase 3 — Preparação e processamento
- Cadastro de funcionários.
- Associação das assinaturas.
- Interface de processamento.
- Indicadores de progresso.

### Fase 4 — Conferência
- Visualizador PDF.
- Navegação.
- Aprovação.
- Rejeição.
- Reprocessamento.

### Fase 5 — Integração
- Conectar o frontend ao backend.
- Implementar comunicação com o servidor.
- Integrar o armazenamento.
- Testar processamento real.

### Fase 6 — Testes e estabilização
- Testes com lotes de diferentes tamanhos.
- Testes de falhas.
- Testes de posicionamento.
- Testes de preservação dos originais.
- Testes de uso simultâneo.

---

## 9. PENDÊNCIAS E DECISÕES FUTURAS

- Definir nome definitivo do produto.
- Definir identidade visual.
- Confirmar dimensões e coordenadas do template.
- Confirmar os funcionários e seus dados.
- Definir estrutura definitiva de armazenamento.
- Escolher banco de dados.
- Definir estratégia de execução das filas.
- Definir política de backup.
- Definir comportamento para arquivos duplicados.
- Definir retenção e histórico das versões processadas.
- Definir requisitos de segurança para implantação.

---

## 10. CRITÉRIO DE SUCESSO DO MVP

O MVP será considerado funcional quando um operador conseguir:

1. Disponibilizar aproximadamente 50 documentos PDF na pasta de entrada.
2. Visualizá-los na interface.
3. Associar os funcionários responsáveis.
4. Processar o lote.
5. Identificar eventuais erros individuais.
6. Conferir visualmente cada documento.
7. Aprovar ou rejeitar os resultados.
8. Reprocessar documentos quando necessário, sem alterar os originais.
9. Encontrar facilmente todos os arquivos em suas respectivas pastas.

**Objetivo final:** um assinador de PDFs confiável, intuitivo, não destrutivo e preparado para crescer sem perder sua simplicidade operacional.