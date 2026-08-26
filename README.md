# Devocional Diário — IEAD Ministério Laulane

Aplicação **Next.js + React + Tailwind + Supabase** para publicação de devocionais diários da Igreja Evangélica Assembleia de Deus Ministério Laulane.

## Stack

- Next.js (App Router)
- React
- Tailwind CSS
- Supabase (Database + Auth)

## Funcionalidades

### Área pública
- Página inicial com **devocional do dia**:
  - título
  - versículo
  - reflexão
  - oração
  - data de publicação
- Página **Arquivo** com devocionais anteriores publicados.

### Área administrativa (protegida)
- Login com Supabase Auth
- Criar devocional
- Editar devocional
- Publicar/despublicar devocional
- Excluir devocional
- Feedback de sucesso/erro para operações de CRUD

## Identidade visual

Foi aplicada uma paleta aproximada da referência enviada:
- Azul forte (`church-primary`)
- Laranja (`church-accent`)
- Branco e tons claros para superfícies

Os tokens ficam em `/home/runner/work/devotional-app/devotional-app/app/globals.css`.

## Variáveis de ambiente

Crie um arquivo `.env.local` com base em `.env.example`:

```bash
cp .env.example .env.local
```

Preencha:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Instalação e execução local

```bash
npm install
npm run dev
```

App: `http://localhost:3000`

## Configuração do Supabase (passo a passo)

No SQL Editor do Supabase, execute nesta ordem:

1. `/home/runner/work/devotional-app/devotional-app/supabase/sql/01_schema.sql`
2. `/home/runner/work/devotional-app/devotional-app/supabase/sql/02_rls_policies.sql`
3. `/home/runner/work/devotional-app/devotional-app/supabase/sql/03_admin_setup.sql`

### O que os scripts fazem

- `01_schema.sql`
  - Cria `public.devotionals`
  - Cria `public.profiles`
  - Índices de performance
  - Trigger de `updated_at`
  - Trigger para sincronizar `published_at`
  - Trigger para criar profile automaticamente ao criar usuário no Auth

- `02_rls_policies.sql`
  - Habilita RLS
  - Leitura pública apenas de devocionais publicados
  - Escrita/edição/exclusão apenas para admins autenticados

- `03_admin_setup.sql`
  - Cria função `public.promote_user_to_admin(user_email text)`

## Como criar usuário admin

1. No Supabase Auth, crie um usuário com e-mail/senha.
2. No SQL Editor, execute:

```sql
select public.promote_user_to_admin('admin@exemplo.com');
```

3. Faça login em `/admin/login` com esse usuário.

## Deploy

### Vercel (recomendado)
1. Conecte o repositório no Vercel.
2. Defina as variáveis:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy.

## Validação manual rápida

1. Acessar `/` e confirmar carregamento do devocional publicado mais recente.
2. Acessar `/arquivo` e confirmar listagem de publicados.
3. Entrar em `/admin/login` com usuário admin.
4. Criar/editar/publicar/despublicar/excluir devocional e validar feedbacks.
