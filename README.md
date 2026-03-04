# 📦 StockFlow — Sistema de Controle de Estoque

Sistema web completo para gerenciamento de estoque com suporte a múltiplas filiais, desenvolvido com **FastAPI**, **React** e **PostgreSQL**.

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?style=flat&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat&logo=docker&logoColor=white)

## ✨ Funcionalidades

- **Cadastro de Produtos** — categorias, SKU, unidade de medida, estoque mínimo
- **Movimentações** — entradas e saídas com histórico completo e rastreabilidade
- **Dashboard** — visão geral do estoque com alertas de produtos abaixo do mínimo
- **Relatórios** — movimentações por período, produtos mais movimentados, valorização do estoque
- **API REST** — documentação automática via Swagger UI

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Backend | Python 3.11, FastAPI, SQLAlchemy, Alembic |
| Frontend | React 18, Vite, TailwindCSS, Recharts |
| Banco de Dados | PostgreSQL 15 |
| Infra | Docker, Docker Compose |

## 🚀 Como rodar localmente

### Pré-requisitos
- Docker e Docker Compose instalados

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/stockflow.git
cd stockflow
```

### 2. Configure as variáveis de ambiente
```bash
cp .env.example .env
# Edite o .env com suas configurações
```

### 3. Suba os containers
```bash
docker-compose up --build
```

### 4. Acesse
- **Frontend:** http://localhost:5173
- **API Docs (Swagger):** http://localhost:8000/docs
- **API Docs (ReDoc):** http://localhost:8000/redoc

## 📁 Estrutura do Projeto

```
stockflow/
├── backend/
│   ├── app/
│   │   ├── models/        # Modelos do banco (SQLAlchemy)
│   │   ├── routers/       # Endpoints da API
│   │   ├── schemas/       # Validação de dados (Pydantic)
│   │   ├── services/      # Lógica de negócio
│   │   ├── database.py    # Configuração do banco
│   │   └── main.py        # Entry point da API
│   ├── alembic/           # Migrations do banco
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── services/      # Chamadas à API
│   │   └── hooks/         # Custom hooks
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── .env.example
```

## 📸 Screenshots

> Dashboard com visão geral do estoque, alertas e gráficos de movimentação.

## 📄 Licença

MIT License — veja [LICENSE](LICENSE) para detalhes.

---

Desenvolvido por [Seu Nome](https://github.com/seu-usuario)
