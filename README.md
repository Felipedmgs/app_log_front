📘 App Registros – React + Node + Oracle

Aplicação simples que lista registros armazenados em um banco Oracle através de um backend em Node.js.
O frontend em React exibe os dados em uma caixa centralizada com barra de rolagem.

Perfeito para estudos, prova de conceito (POC) ou integração com banco Oracle local.

🚀 Tecnologias utilizadas
Frontend

React (Vite)

CSS puro

Fetch API para chamadas HTTP

Backend

Node.js

Express

OracleDB (modo thin)

Banco de Dados

Oracle Database (XE, Free ou Standard)

📂 Estrutura do projeto
root/
 ├── backend/
 │    ├── src/
 │    │    ├── app.js
 │    │    └── ...
 │    ├── package.json
 │    └── .env (não versionado)
 │
 ├── frontend/
 │    ├── src/App.jsx
 │    ├── src/App.css
 │    └── package.json
 │
 └── README.md

🔧 Como rodar o backend
1️⃣ Instalar dependências
cd backend
npm install

2️⃣ Criar arquivo .env

⚠️ NÃO COMMITAR → já está no .gitignore.

ORACLE_USER=seu_usuario
ORACLE_PASSWORD=sua_senha
ORACLE_CONNECT_STRING=SEU_IP:1521/FREEPDB1
PORT=3000

3️⃣ Iniciar o servidor
npm start


O backend sobe em:
👉 http://localhost:3000/api/registros

🎨 Como rodar o frontend
1️⃣ Instalar dependências
cd frontend
npm install

2️⃣ Rodar o servidor de desenvolvimento
npm run dev


Acesse:
👉 http://localhost:5173

🖥️ Como funciona a interface

A interface exibe:

Lista de registros (ID, Nome, Contato)

Caixa centralizada na página

Barra de rolagem interna

Layout responsivo e limpo

Exemplo do componente principal:

<div className="page-wrapper">
  <div className="card-box">
    <h1 className="titulo">Registros</h1>
    <div className="table-box">
      <!-- tabela aqui -->
    </div>
  </div>
</div>

🛠️ Endpoints
GET /api/registros

Retorna:

[
  {
    "ID": 1,
    "NOME": "Fulano",
    "CONTATO": "teste@teste.com"
  }
]


O backend executa:

SELECT id, nome, contato
FROM cliente
ORDER BY id;

⚙️ Requisitos para rodar Oracle

Oracle Database instalado (XE ou Free)

Listener ativo na porta 1521

Firewall liberado para conexões locais (WSL/Windows)

🧰 Scripts úteis
Backend
Comando	Ação
npm start	inicia o servidor Express
npm run dev	(se configurado) modo desenvolvimento
Frontend
Comando	Ação
npm run dev	roda o React em ambiente local