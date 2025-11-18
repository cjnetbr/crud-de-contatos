# CRUD de Contatos — JavaScript Puro + Fetch + JSON Server

Aplicação construída com foco em aprendizado guiado, seguindo metodologia incremental:

- lógica → micro-passos → código → testes → versionamento.

---

## 🧩 Fase 1 — Planejamento e Arquitetura

**Resultados desta fase:**

- Escolha do tema: **CONTATOS**
- Definição da entidade com campos: id, nome, email, telefone, categoria, favorito
- Desenho do estado global
- Arquitetura modular definida:
  - app.js
  - api.js
  - ui.js
  - form.js
  - helpers.js
- Fluxo geral da aplicação e diagramas
- Planejamento do repositório Git/GitHub
- Branches definidas: develop, doc, deploy

---

## 🧩 Fase 2 — Backend Fake (JSON Server)

**Resultados desta fase:**

- Instalação do JSON Server (npm global)
- Estrutura de pastas criada
- Criação do `db.json` inicial:

```json
{
  "contatos": []
}
```

- Teste do endpoint `/contatos`
- Configuração do Git inicial
- Documentação registrada no CHANGELOG

---

## 🧩 Fase 3 — Arquitetura do Front-End

**Resultados desta fase:**

- Estrutura mínima do `index.html`
- Criação dos módulos JavaScript (somente assinaturas):
  - `app.js` — orquestrador
  - `api.js` — comunicação com API fake
  - `ui.js` — interface
  - `form.js` — controle do formulário
  - `helpers.js` — utilidades puras
- Testes estruturais sem erros
- Documentação registrada

---

## 🎯 Próximas Fases

### **Fase 4 — Implementação Real**

- Implementação real da comunicação (fetch)
- States reais (loading, erro)
- CRUD completo
- Validações
- Renderização completa

---

## 📂 Estrutura do Projeto

```
crud-contatos/
│
├── backend/
│   └── db.json
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js
│       ├── api.js
│       ├── ui.js
│       ├── form.js
│       └── helpers.js
│
└── docs/
    ├── README.md
    └── CHANGELOG.md
```

---
