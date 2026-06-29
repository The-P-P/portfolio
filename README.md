# Portfólio — Analista / Cientista de Dados

Portfólio bilíngue (PT/EN) construído com Next.js, TypeScript e Tailwind CSS. Visual dark com glassmorphism, gradientes e animações Framer Motion.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **next-intl** — internacionalização PT/EN
- **Framer Motion** — animações
- **Lucide React** — ícones

## Começar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) — redireciona automaticamente para `/pt`.

## Editar conteúdo

Todo o conteúdo editável está centralizado em 4 arquivos:

| Arquivo | O que editar |
|---------|-------------|
| `src/data/profile.ts` | Nome, bio, e-mail, links sociais |
| `src/data/skills.ts` | Categorias de habilidades e níveis |
| `src/data/projects.ts` | Projetos e case studies completos |
| `src/data/education.ts` | Formação acadêmica |

### Textos da interface (botões, labels)

- `src/messages/pt.json` — português
- `src/messages/en.json` — inglês

### Currículo PDF

Substitua o arquivo `public/resume.pdf` pelo seu currículo real.

### Imagens dos projetos

Adicione imagens em `public/projects/` e atualize os caminhos em `src/data/projects.ts`.

## Adicionar um novo projeto

1. Adicione uma entrada em `src/data/projects.ts` com todos os campos bilíngues
2. Coloque a imagem em `public/projects/`
3. O slug define a URL: `/pt/projects/seu-slug`

## Deploy na Vercel

1. Crie um repositório no GitHub e faça push do projeto
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. A Vercel detecta Next.js automaticamente — clique em Deploy
4. (Opcional) Configure um domínio customizado nas configurações do projeto

```bash
git add .
git commit -m "feat: portfolio inicial"
git push -u origin main
```

## Estrutura

```
src/
├── app/[locale]/          # Rotas com i18n
├── components/
│   ├── layout/            # Header, Footer
│   ├── sections/          # Hero, About, Skills, Projects, Education
│   ├── projects/          # ProjectCard, CaseStudyLayout
│   └── ui/                # GlassCard, Button, etc.
├── data/                  # Conteúdo editável
├── i18n/                  # Configuração next-intl
└── messages/              # Traduções da UI
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | Verificar lint |
