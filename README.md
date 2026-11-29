# Frontend PT CJR 2026.2 — Grupo 10

Interface web da plataforma **Stock.io**, desenvolvida em **Next.js 16** (App Router) com **React 19**, **TypeScript** e **Tailwind CSS v4** para o processo trainee da empresa júnior **CJR** (Universidade de Brasília).

O frontend consome a API REST desenvolvida em NestJS, proporcionando uma experiência moderna, rápida e responsiva para navegação em lojas, catálogo de produtos, gerenciamento de estoque, avaliações com notas de 1 a 5 estrelas e comentários em tópicos (threads).

---

## Sumário

- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar o projeto](#como-rodar-o-projeto)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Estrutura de Rotas e Páginas](#estrutura-de-rotas-e-páginas)
- [Comunicação com o Backend e Autenticação](#comunicação-com-o-backend-e-autenticação)
- [Estrutura de Pastas](#estrutura-de-pastas)

---

## Tecnologias

| Tecnologia | Versão / Descrição |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server & Client Components) |
| **Biblioteca UI** | [React 19](https://react.dev/) & React DOM 19 |
| **Linguagem** | [TypeScript](https://www.typescriptlang.org/) |
| **Estilização** | [Tailwind CSS v4](https://tailwindcss.com/) com `@tailwindcss/postcss` |
| **Cliente HTTP** | [Axios](https://axios-http.com/) com interceptors de token e tratamento de erros |
| **Ícones** | [Lucide React](https://lucide.dev/) |
| **Tipografia** | Fonte Geist via `next/font` |

---

## Funcionalidades

### 🔐 Autenticação e Gestão de Contas
- **Login e Cadastro**: Formulários com validação integrada, persistência de token JWT e feedback visual de erros.
- **Recuperação de Senha**: Fluxo completo com tela de solicitação (`/esqueci-senha`) e tela de redefinição com token recebido por e-mail (`/redefinir-senha`).
- **Guarda de Rotas**: Componente de proteção (`RotaProtegida`) que assegura que telas restritas sejam acessadas somente por usuários autenticados.
- **Perfil do Usuário**: Visualização de informações cadastrais, alteração de dados, troca de senha e histórico de avaliações emitidas.

### 🏠 Página Inicial (`/home`)
- **Barra de Pesquisa Inteligente**: Campo de busca com debounce (`useDebounce`) para consultas dinâmicas de produtos em tempo real sem sobrecarregar o backend.
- **Carrossel de Categorias**: Navegação rápida pelas principais categorias do marketplace.
- **Vitrine Temática**: Seções automáticas de produtos em destaque divididos por categorias (Mercado, Beleza, Moda, Eletrônicos).
- **Catálogo de Lojas**: Seção com apresentação das lojas cadastradas na plataforma.

### 📦 Catálogo e Detalhes de Produtos
- **Listagem e Filtros**: Busca por termo, filtragem por categoria (com suporte a subcategorias) e ordenação por relevância, preço ou data.
- **Página de Detalhes (`/produtos/[id]`)**:
  - Galeria de imagens do produto.
  - Informações de preço, estoque e descrição detalhada.
  - Indicador da loja responsável com link direto.
  - Média de notas agregada e número total de avaliações.
  - Recomendações de outros produtos da mesma loja.
- **Gestão de Produtos ("Meus Produtos")**: Painel para lojistas criarem, editarem e removerem produtos com controle de estoque e múltiplas fotos via modal dedicado (`ModalProduto`).

### 🏬 Lojas e Marcas
- **Páginas de Lojas (`/lojas`, `/lojas/[id]`)**: Exibição da identidade visual da loja (logo, banner, sticker), categoria principal, descrição institucional, catálogo de produtos da loja e avaliações recebidas.
- **Criação e Gestão**: Usuários autenticados podem criar e administrar suas próprias lojas.

### ⭐ Avaliações e Discussões
- **Avaliações com Notas (1 a 5)**: Avaliação detalhada tanto de produtos quanto de lojas.
- **Comentários em Threads**: Discussões com respostas encadeadas (`comentarioPaiId`), permitindo interação direta entre lojistas e clientes.

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 20 ou superior recomendada)
- `npm` (gerenciador de pacotes do Node)
- Backend da aplicação rodando (por padrão na porta `3000`)

---

## Como rodar o projeto

### 1. Clonar e Instalar Dependências

Acesse o diretório do frontend e instale as dependências:

```bash
cd PT-2026-2-Grupo-10-front
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` a partir do exemplo `.env.example`:

```bash
# Linux / macOS / Git Bash
cp .env.example .env.local

# Windows (PowerShell)
Copy-Item .env.example .env.local

# Windows (cmd)
copy .env.example .env.local
```

Certifique-se de que a variável `NEXT_PUBLIC_API_URL` aponte para o backend em execução (ex: `http://localhost:3000`).

### 3. Iniciar o Servidor de Desenvolvimento

Execute o servidor local:

```bash
npm run dev
```

A aplicação iniciará na porta **3001** e estará disponível em: **`http://localhost:3001`**

*(Nota: A porta 3001 é configurada propositalmente para evitar conflitos com o backend NestJS que roda na porta 3000).*

---

## Variáveis de Ambiente

Configuração definida no arquivo `.env.local`:

| Variável | Obrigatória | Padrão | Descrição |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Sim | `http://localhost:3000` | URL base da API REST do backend NestJS |

> **Atenção**: No Next.js, variáveis expostas ao navegador devem obrigatoriamente iniciar com o prefixo `NEXT_PUBLIC_`. Caso altere este valor, reinicie o servidor com `npm run dev`.

---

## Scripts Disponíveis

| Comando | Finalidade |
| :--- | :--- |
| `npm run dev` | Inicia o servidor Next.js em modo desenvolvimento na porta 3001 (`next dev -p 3001`) |
| `npm run build` | Compila e otimiza a aplicação para produção (`next build`) |
| `npm run start` | Executa a versão compilada de produção na porta 3001 (`next start -p 3001`) |
| `npm run lint` | Executa a verificação estática de código com o ESLint |

---

## Estrutura de Rotas e Páginas

O projeto utiliza o **App Router** do Next.js:

| Rota | Descrição | Acesso |
| :--- | :--- | :---: |
| `/` | Redireciona automaticamente para `/home` | Público |
| `/home` | Página principal com carrossel, busca em tempo real, vitrine e lojas | Público |
| `/login` | Tela de autenticação com e-mail e senha | Público |
| `/cadastro` | Tela de criação de nova conta | Público |
| `/esqueci-senha` | Solicitação de link de recuperação de senha por e-mail | Público |
| `/redefinir-senha` | Definição de nova senha através de token | Público |
| `/produtos` | Catálogo geral de produtos com listagem e filtros | Público |
| `/produtos/[id]` | Detalhes do produto, galeria de imagens, avaliações e comentários | Público |
| `/meus-produtos` | Painel de gerenciamento dos produtos do usuário logado | Restrito |
| `/lojas` | Lista geral de lojas parceiras | Público |
| `/lojas/[id]` | Perfil e catálogo de uma loja específica | Público |
| `/categorias/[categoria]` | Produtos agrupados pela categoria selecionada | Público |
| `/perfil` e `/perfil/[id]` | Painel de perfil do usuário, edição de dados e histórico | Restrito |
| `/avaliacoes/[id]` | Visualização e gestão de avaliações específicas | Público/Restrito |
| `/comentarios` | Tela de interação e moderação de comentários | Restrito |

---

## Comunicação com o Backend e Autenticação

A integração HTTP com o NestJS é centralizada em `src/services/api.ts`:

1. **Injeção Automática de Token**: A cada requisição enviada pelo Axios, um interceptor recupera o JWT salvo no navegador (via `getToken()`) e adiciona o cabeçalho `Authorization: Bearer <token>`.
2. **Tratamento de Sessão Expirada**: Ao receber uma resposta `401 Unauthorized` da API (exceto na tentativa inicial de login), o interceptor limpa o token armazenado e redireciona automaticamente o usuário para a página `/login`.
3. **Serviços Modularizados**:
   - `authService.ts`: Login, logout, getMe, recuperação e redefinição de senha.
   - `userService.ts`: Cadastro, consulta e atualização de perfil/senha.
   - `produtoService.ts`: Listagem, detalhes, criação, edição, remoção e galeria de fotos de produtos.
   - `lojaService.ts`: CRUD de lojas e avaliações de lojas (`/store-reviews`).
   - `categoriaService.ts`: Consulta de categorias e opções com caminho hierárquico.
   - `comentarioService.ts`: Criação, resposta, atualização e exclusão de comentários.

---

## Estrutura de Pastas

```text
PT-2026-2-Grupo-10-front/
├── public/                    # Arquivos estáticos (imagens, ícones)
├── src/
│   ├── app/                   # Rotas e páginas do App Router
│   │   ├── avaliacoes/        # Página de avaliações
│   │   ├── cadastro/          # Página de cadastro de usuário
│   │   ├── categorias/        # Navegação por categoria dinâmica
│   │   ├── comentarios/       # Interações de comentários
│   │   ├── esqueci-senha/     # Recuperação de senha
│   │   ├── home/              # Página principal (Dashboard)
│   │   ├── login/             # Página de login
│   │   ├── lojas/             # Listagem e perfil de lojas
│   │   ├── meus-produtos/     # Gestão dos produtos do usuário
│   │   ├── perfil/            # Edição de perfil do usuário
│   │   ├── produtos/          # Catálogo e detalhes de produto
│   │   ├── redefinir-senha/   # Redefinição de senha via token
│   │   ├── layout.tsx         # Layout raiz (Geist font, metadados)
│   │   └── page.tsx           # Redirecionamento da raiz para /home
│   ├── components/            # Componentes reutilizáveis
│   │   ├── avaliacao/         # Componentes de notas e reviews
│   │   ├── cadastro/          # Formulário de cadastro
│   │   ├── categorias/        # Componentes de exibição de categorias
│   │   ├── home/              # Carrossel, busca, seções e fantoche
│   │   ├── login/             # Formulário de login
│   │   ├── loja/              # Componentes de apresentação de lojas
│   │   ├── perfil/            # Formulários de perfil e alteração de senha
│   │   ├── produto/           # Modal de produto, galeria e estoque
│   │   ├── produtos/          # Cards de produto
│   │   ├── Navbar.tsx         # Barra de navegação global
│   │   └── RotaProtegida.tsx  # Wrapper de proteção de rotas privadas
│   ├── hooks/                 # Custom hooks (ex: useDebounce)
│   ├── services/              # Camada de comunicação com a API (Axios)
│   ├── types/                 # Definições de tipos TypeScript (produto, user, etc.)
│   └── utils/                 # Funções utilitárias (token, formatação, erros)
├── .env.example               # Modelo de variáveis de ambiente
├── eslint.config.mjs          # Configuração do ESLint
├── next.config.ts             # Configuração do Next.js
├── postcss.config.mjs         # Configuração do PostCSS com Tailwind v4
└── tsconfig.json              # Configurações do TypeScript
```
