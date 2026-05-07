# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## About This Project

Это мой учебный pet-проект по Nuxt, где я практикую современные подходы: pages, layouts, plugins, composables, middleware, stores, работу с API и стилизацию на Tailwind CSS.

## SEO Checklist (Nuxt Best Practices)

Этот проект можно использовать как шпаргалку по SEO в Nuxt:

- `useSeoMeta` на страницах (title, description, robots, Open Graph, Twitter Cards)
- canonical URL через `useHead`
- разные `robots` для публичных и служебных страниц (`index,follow` vs `noindex,nofollow`)
- базовые мета по умолчанию в `nuxt.config.ts` (`charset`, `viewport`, `theme-color`, `format-detection`)
- `robots.txt` + `sitemap.xml` в `public/`
- JSON-LD пример на страницах контента (Schema.org)

Полезные переменные окружения:

- `NUXT_PUBLIC_SITE_URL` — публичный URL сайта (например, `https://example.com`)
- `NUXT_PUBLIC_API_BASE` — базовый URL API

Запуск мок-бэка:
`yarn json-server --watch db.json --port 3001`
