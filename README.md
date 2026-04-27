# MiniBlog

Aplicação de blog desenvolvida com **React** e **Firebase**, permitindo que usuários se cadastrem, façam login e publiquem posts.

## Tecnologias

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Firebase](https://firebase.google.com/) — Authentication e Firestore
- [React Router DOM v7](https://reactrouter.com/)
- Context API para gerenciamento de estado de autenticação

## Funcionalidades

- Cadastro e login de usuários via Firebase Authentication
- Rotas protegidas: criação de posts e dashboard exigem autenticação
- Redirecionamento automático baseado no estado do usuário
- Publicação de posts salvos no Firestore

## Estrutura do Projeto

```
src/
├── components/     # Navbar e Footer
├── context/        # AuthContext (estado global do usuário)
├── firebase/       # Configuração do Firebase
├── hooks/          # useAuthentication (registro, login, logout)
└── pages/          # Home, About, Login, Register, CreatePost, Dashboard
```

## Como Rodar

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Configure seu projeto Firebase em `src/firebase/config.js` com suas credenciais.

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Scripts Disponíveis

| Comando           | Descrição                            |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera o build de produção             |
| `npm run preview` | Pré-visualiza o build de produção    |
| `npm run lint`    | Executa o ESLint                     |
