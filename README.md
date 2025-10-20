# Validação da Interface do Usuário: Uma Demonstração Prática de Qualidade de Software

![Status do Projeto](https://img.shields.io/badge/Status-Concluído-blue)
![Testado com](https://img.shields.io/badge/Testado%20com-Cypress-04C38E.svg?logo=cypress)
![Auditado com](https://img.shields.io/badge/Auditado%20com-Lighthouse-F44336.svg?logo=google-lighthouse)

Este repositório contém o código-fonte de um projeto acadêmico desenvolvido para a disciplina de **Qualidade e Testes de Software** da Fatec Araras. O objetivo é demonstrar, de forma prática e objetiva, a aplicação de conceitos fundamentais de QA (Quality Assurance) no contexto do desenvolvimento Front-end.

## 1. Objetivo Acadêmico

O projeto simula um cenário real de desenvolvimento onde a qualidade da interface do usuário é validada através de duas abordagens de teste complementares, baseadas na técnica de **Teste de Caixa-Preta**.

1. **Testes Não-Funcionais:** Focados em *como* o sistema funciona (Performance, Acessibilidade).
2. **Testes Funcionais:** Focados em *o que* o sistema faz (O fluxo de formulário funciona?).

Esta abordagem demonstra uma mentalidade de **Shift-Left Testing**, onde a qualidade é integrada desde as fases iniciais do desenvolvimento, reduzindo custos e prevenindo defeitos em produção.

## 2. Conceitos Técnicos Demonstrados

A demonstração prática contida neste projeto aborda os seguintes conceitos teóricos da engenharia de software:

### 2.1. Testes Não-Funcionais (Google Lighthouse)

Utilizamos o Google Lighthouse como ferramenta de auditoria para realizar testes focados em atributos de qualidade não-funcionais. A página `index.html` foi otimizada para atingir pontuações ideais em:

* **Teste de Desempenho (Performance):** Validação de métricas como Core Web Vitals, garantindo um carregamento rápido.
* **Teste de Acessibilidade (A11y):** Garantia de que a aplicação é utilizável por pessoas com deficiência, seguindo as diretrizes do WCAG.

### 2.2. Testes Funcionais Automatizados (Cypress)

Utilizamos o Cypress para a automação de testes focados em requisitos funcionais.

* **Teste End-to-End (E2E):** O script `formulario.cy.js` simula a jornada completa de um usuário ao preencher o formulário, validando se o fluxo de negócio funciona do início ao fim.
* **Teste de Regressão:** O mesmo script serve como uma "rede de segurança". Ao ser executado, ele garante que novas alterações no código não introduziram **regressões** (bugs) em funcionalidades que antes estavam corretas.

## 3. Tecnologias Utilizadas

<a href="https://developer.mozilla.org/pt-BR/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"></a>
<a href="https://developer.mozilla.org/pt-BR/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"></a>
<a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"></a>
<a href="https://nodejs.org/en"><img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"></a>
<a href="https://www.cypress.io/"><img src="https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white" alt="Cypress"></a>
<a href="https://developer.chrome.com/docs/lighthouse/"><img src="https://img.shields.io/badge/Lighthouse-F44336?style=for-the-badge&logo=google-lighthouse&logoColor=white" alt="Lighthouse"></a>

## 4. Como Executar o Projeto

Para replicar os testes localmente, siga os passos abaixo.

### Pré-requisitos

* [Node.js](https://nodejs.org/en/) (versão 16 ou superior)
* Um navegador baseado em Chromium (Google Chrome, Edge, etc.)

### Passos para Execução

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/MaikonGino/testes_front-end.git](https://github.com/MaikonGino/testes_front-end.git)
    cd testes_front-end
    ```

2.  **Instale as dependências:**
    (Isso irá instalar o Cypress)
    ```bash
    npm install
    ```

3.  **Para executar os Testes Funcionais (Cypress):**
    ```bash
    npx cypress open
    ```
    * Na interface do Cypress, clique em **"E2E Testing"**.
    * Escolha um navegador e clique para iniciar.
    * Na lista de "Specs", clique em `formulario.cy.js` para ver o robô em ação.

4.  **Para executar os Testes Não-Funcionais (Lighthouse):**
    * Abra o arquivo `index.html` diretamente no seu navegador Chrome.
    * Abra as Ferramentas de Desenvolvedor (F12).
    * Vá até a aba "Lighthouse" e rode a análise.

## 5. Autor

Desenvolvido por **Maikon Gino**.

[![GitHub](https://img.shields.io/badge/GitHub-MaikonGino-181717?style=for-the-badge&logo=github)](https://github.com/MaikonGino)

---
*Projeto desenvolvido como requisito avaliativo para a disciplina de Qualidade e Testes de Software na FATEC Araras - Centro Paula Souza.*
