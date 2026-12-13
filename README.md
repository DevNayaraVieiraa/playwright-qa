# 🎭 Playwright QA — Testes E2E e de API

[![Playwright Tests](https://github.com/DevNayaraVieiraa/playwright-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/DevNayaraVieiraa/playwright-qa/actions/workflows/playwright.yml)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

Projeto de automação de testes com **Playwright + TypeScript**, cobrindo interface (E2E) e API REST, executado automaticamente no **GitHub Actions**.

📊 **Relatório da última execução:** https://devnayaravieiraa.github.io/playwright-qa/

## O que é testado

| Tipo | Alvo | Casos |
|---|---|---|
| E2E (Chromium e Firefox) | [TodoMVC](https://demo.playwright.dev/todomvc) | CT01–CT08: criar, concluir, filtrar, editar, limpar, validação de campo vazio e persistência |
| API | [JSONPlaceholder](https://jsonplaceholder.typicode.com) | CT09–CT14: GET, POST, PUT, DELETE, contrato e 404 |

## Boas práticas aplicadas

- **Page Object Model** (`pages/TodoPage.ts`)
- Localizadores acessíveis (`getByRole`, `getByPlaceholder`, `getByTestId`)
- Execução **cross-browser** e em paralelo
- Screenshot, vídeo e trace em caso de falha
- CI com execução em push, pull request e semanal, com relatório HTML publicado no GitHub Pages

## Como rodar

```bash
npm install
npx playwright install
npm test            # todos os testes
npm run test:ui     # só E2E
npm run test:api    # só API
npm run report      # abre o relatório
```

## Estrutura

```
├── pages/            # Page Objects
├── tests/
│   ├── ui/           # testes E2E
│   └── api/          # testes de API
├── playwright.config.ts
└── .github/workflows/playwright.yml
```

---
Feito por **Nayara Vieira** · [Portfólio](https://portfolio-nayara-gamma.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/nayaravieira-pcd)
