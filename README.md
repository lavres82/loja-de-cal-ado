
# LOJA DE CALÇADO

## Visão geral

Este projeto inclui dois lados:

- `frontend/`: aplicação React/Vite
- `backend/`: API Node.js + Express + MongoDB

## Requisitos

- Node.js 18+ instalado
- MongoDB Atlas (string de conexão no backend)

## Configuração do backend

1. Entre na pasta do backend:

   ```bash
   cd backend
   ```

2. Instale dependências:

   ```bash
   npm install
   ```

3. Configure o arquivo `backend/.env` com sua conexão MongoDB:

   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/todoapp
   ```

4. Inicie o backend:

   ```bash
   npm run dev
   ```

5. Verifique a API:

   ```
   http://localhost:3000/tasks
   ```

## Configuração do frontend

1. Na raiz do projeto, instale dependências (se ainda não instalou):

   ```bash
   npm install
   ```

2. Crie o arquivo `.env` na raiz do frontend com a URL da API:

   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. Inicie o frontend:

   ```bash
   npm run dev
   ```

4. Acesse a aplicação no navegador:

   ```
   http://localhost:5173
   ```

## Uso

- O frontend consome a API em `/tasks`
- O backend salva tarefas no MongoDB

## Observações

- Certifique-se de que o MongoDB Atlas permite conexões do seu IP.
- O arquivo `backend/.env` não deve ser enviado para o repositório.
  