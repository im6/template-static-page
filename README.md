# Static Page Template

A starter for static sites. The example page is Node.js Fun, an introduction to Node.js for beginners.

## Tech stack

- **Bun 1.5** for dependency installation and project scripts
- **Vite** for the development server and production builds
- **Tailwind CSS** for styling
- **TypeScript** for browser code and type checking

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

The build checks TypeScript and writes the static site to `dist/`. Preview it at <http://localhost:4173/>. To deploy, publish the full contents of `dist/`, including `assets/`, at your site's root.
