# Static Page Template

A starter for static sites built with Bun 1.5, TypeScript, Vite, and Tailwind CSS. The example page is Node.js Fun, an introduction to Node.js for beginners.

## Local development

Install [Bun 1.5](https://bun.com/docs/installation), then run:

```sh
bun install
bun run dev
```

Open <http://localhost:5173/>. Edit `index.html` for the page content, `src/main.ts` for browser code, and `src/style.css` for styles.

## Production build

```sh
bun run build
bun run preview
```

The build checks TypeScript and writes the static site to `dist/`. Preview it at <http://localhost:4173/> or publish the contents of `dist/` to any static host.
