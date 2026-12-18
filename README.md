# 📈 Swing Trade AI

> **Plataforma Quantitativa de Inteligência Artificial, Rastreamento Setorial e Análise Técnica em Tempo Real para Swing Trade.**  
> Desenvolvido em parceria com a **[ScienceBit](https://sciencebit.com.br)** • *Hub de Engenharia de Software, Ciência de Dados e Inteligência Financeira*.

[![GitHub Repository](https://img.shields.io/badge/GitHub-camera3tuca%2FSwing--Trade--AI--181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/camera3tuca/Swing-Trade-AI-)
[![Website](https://img.shields.io/badge/Site-sciencebit.com.br-0066FF?style=for-the-badge&logo=google-chrome&logoColor=white)](https://sciencebit.com.br)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-2.5_Flash-8E75C2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

---

## 🚀 Visão Geral

O **Swing Trade AI** é um terminal financeiro moderno projetado para operadores de **Swing Trade** e entusiastas de análise quantitativa. Ele resolve o desafio diário do trader de varrer milhares de ativos em busca de oportunidades com assimetria favorável de risco-retorno, combinando:

1. **Rastreador de Maiores Quedas do Mercado Americano (Screener Geral):** Monitora em tempo real de 100 a 250 ativos com maiores quedas no pregão na **NYSE e NASDAQ**, identificando sobrevendidos e potenciais repiques técnicos.
2. **Classificação e Termômetro Setorial:** Agrupamento inteligente em 11 setores industriais com mapa de calor de performance média diária e visualização agrupada em cards com métricas consolidadas.
3. **Indicadores Técnicos Quantitativos:** Cálculo nativo de RSI (14), MACD (12, 26, 9), Bandas de Bollinger (20, 2), Médias Móveis Exponenciais e Simples (EMA 9, SMA 20, 50, 200), ATR e canais de Suporte/Resistência.
4. **Parecer Técnico por Inteligência Artificial (Gemini):** Geração de pareceres técnicos automatizados com viés (Compra/Venda/Neutro), parâmetros operacionais sugeridos (Entrada, Stop Loss, Alvo 1 e 2) e cálculo de relação Risco:Retorno.
5. **Aviso Legal & Isenção de Responsabilidade:** Módulos e modais educativos deixando explícito o caráter analítico da ferramenta e a total ausência de responsabilidade por decisões operacionais dos usuários.

---

## ⚡ Principais Funcionalidades

### 1. Monitor de Ações Americanas Ordenadas por Queda
* **Screener em Tempo Real:** Captura os maiores perdedores do dia nos Estados Unidos direto dos livros de ofertas.
* **Catálogo Selecionado S&P 500 / Nasdaq:** Mais de 120 empresas de alta liquidez e volatilidade ideal para operações de 2 a 15 dias.
* **Importador em Lote:** Permite colar tickers customizados (ex: `AAPL, MSFT, NVDA, TSLA, PLTR`) para análise instantânea de múltiplos ativos.

### 2. Termômetro Setorial & Classificação Inteligente
* **11 Setores Mapeados:** Tecnologia & IA, Semicondutores & Hardware, Consumo & E-commerce, Financeiro & Fintech, Saúde & Biotecnologia, Energia & Petróleo, Industrial & Aeroespacial, Comunicações & Mídia, Materiais Básicos, Imobiliário / REITs e Utilidades Públicas.
* **Modo Tabela Ranqueada:** Ordenação por % de queda, ganhos ou alfabética por setor.
* **Modo Agrupado por Setor:** Seções expansíveis por categoria com quantidade de ativos, média diária e badges visuais exclusivos.

### 3. Terminal Técnico Interativo
* Gráficos interativos com velas (Candlestick), volumes diários e linhas sobrepostas de médias móveis.
* Seletor de timeframes dinâmicos: 1 mês, 3 meses, 6 meses, 1 ano e 5 anos com intervalos diários e semanais.
* Integração com mercado brasileiro (B3 - ex: `PETR4.SA`, `VALE3.SA`, `ITUB4.SA`) e criptomoedas (`BTC-USD`).

### 4. Assistente Quant IA & Hub
* Chat técnico com contexto das cotações e indicadores calculados para tirar dúvidas sobre setups, regras de stop e gestão de risco.
* Matriz comparativa de arquiteturas de IA quantitativa (Deep Learning GRU/LSTM vs Transformers vs Reinforcement Learning).

---

## 🛡️ Aviso Legal & Isenção de Responsabilidade

> **IMPORTANTE: LEIA ANTES DE OPERAR**  
> O **Swing Trade AI** e o portal **[sciencebit.com.br](https://sciencebit.com.br)** possuem finalidade estritamente **informativa, tecnológica e educacional**.  
> **NÃO constituem recomendação, consultoria, oferta ou solicitação de compra ou venda de quaisquer valores mobiliários.**  
> O aplicativo, seus mantenedores e criadores **NÃO possuem qualquer responsabilidade** por operações, compras, vendas, lucros ou perdas de qualquer natureza decorrentes do uso das análises e indicadores. O usuário é única e exclusivamente responsável por suas próprias decisões e por sua gestão patrimonial.

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/)
* **Ícones & UI:** [Lucide React](https://lucide.dev/), [Motion](https://motion.dev/)
* **Backend:** [Express 4](https://expressjs.com/), [Node.js](https://nodejs.org/), [TSX](https://github.com/privatenumber/tsx)
* **Inteligência Artificial:** [@google/genai SDK](https://github.com/google-gemini/gemini-api-js) (Gemini 2.5 Flash)
* **Build Tool:** [Vite 8](https://vitejs.dev/)

---

## 📦 Como Rodar o Projeto Localmente

### Pré-requisitos
* **Node.js** (versão 18 ou superior)
* **npm** ou **yarn** / **pnpm**

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/camera3tuca/Swing-Trade-AI-.git
   cd Swing-Trade-AI-
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Copie o arquivo `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```
   Edite o `.env` e adicione sua chave de API do Google Gemini:
   ```env
   GEMINI_API_KEY="sua_chave_gemini_aqui"
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse no navegador:**
   Abra [http://localhost:3000](http://localhost:3000)

---

## 📜 Scripts do Projeto

* `npm run dev`: Inicia o servidor Express full-stack integrado com o Vite em modo desenvolvimento.
* `npm run build`: Compila o frontend React para a pasta `dist/`.
* `npm run lint`: Executa a verificação estática de tipos com o compilador TypeScript (`tsc --noEmit`).
* `npm start`: Executa o servidor em produção.

---

## 🌐 Créditos e Marca

* **Repositório Oficial:** [github.com/camera3tuca/Swing-Trade-AI-](https://github.com/camera3tuca/Swing-Trade-AI-)  
* **Parceiro & Mantenedor:** [ScienceBit (sciencebit.com.br)](https://sciencebit.com.br)
