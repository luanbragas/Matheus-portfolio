# Portfolio Designer - Guia de Configuração

## 1. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um projeto
2. No painel do Supabase, vá em **Settings > API**
3. Copie a **Project URL** e a **anon public key**

## 2. Configurar variáveis de ambiente

Edite o arquivo `.env` na raiz do projeto:

```
VITE_SUPABASE_URL=https://xxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 3. Executar as migrations no Supabase

1. No painel do Supabase, vá em **SQL Editor**
2. Abra o arquivo `src/supabase/migrations.sql`
3. Cole o conteúdo completo no editor e execute

Isso irá criar:
- Todas as tabelas (profiles, projects, categories, skills, etc.)
- Row Level Security (RLS)
- Storage buckets (avatars, projects, banners, documents)
- Triggers automáticos
- Dados iniciais de categorias e configurações

## 4. Criar o usuário administrador

1. No painel do Supabase, vá em **Authentication > Users**
2. Clique em **Add user** e crie um usuário com email e senha
3. Vá em **SQL Editor** e execute:

```sql
-- Substitua 'seu-user-id' pelo ID do usuário criado
UPDATE public.profiles 
SET is_admin = true, name = 'Seu Nome', role = 'UI/UX Designer'
WHERE id = 'seu-user-id';
```

## 5. Instalar dependências e rodar

```bash
npm install
npm run dev
```

## 6. Acessar o sistema

- **Site público**: http://localhost:5173
- **Login admin**: http://localhost:5173/admin/login
- **Painel admin**: http://localhost:5173/admin

## Estrutura do Projeto

```
src/
├── components/
│   ├── admin/          # Componentes da área admin
│   ├── layout/         # Navbar, Footer, ScrollToTop
│   ├── public/         # Hero, ProjectCard, ContactForm, etc.
│   └── ui/             # Button, Input, Badge, Card, Skeleton
├── contexts/
│   ├── AuthContext.jsx  # Autenticação Supabase
│   └── ThemeContext.jsx # Tema claro/escuro
├── hooks/
│   ├── useProjects.js   # Hook para projetos
│   ├── useProfile.js    # Hook para perfil
│   └── useScrollReveal.js
├── layouts/
│   ├── PublicLayout.jsx # Layout público (com navbar/footer)
│   └── AdminLayout.jsx  # Layout admin (com sidebar)
├── pages/
│   ├── public/         # Home, About, Projects, Contact
│   └── admin/          # Dashboard, Projects CRUD, Messages, Profile, Settings
├── routes/
│   └── AppRouter.jsx   # Rotas da aplicação
├── services/           # Camada de acesso ao Supabase
├── supabase/
│   ├── client.js       # Cliente Supabase
│   └── migrations.sql  # SQL de setup completo
└── utils/
    ├── cn.js           # Classnames helper
    └── slugify.js      # Geração de slugs
```

## Deploy (Vercel/Netlify)

1. Faça push do código para um repositório Git
2. Conecte ao Vercel ou Netlify
3. Configure as variáveis de ambiente:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automático!
