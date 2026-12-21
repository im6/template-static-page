# Repository guidance

## Project layout

This is a static site template built with Bun 1.5, Vite, Tailwind CSS, and TypeScript. The example page is Node.js Fun.

- `index.html` contains the page content and metadata.
- `src/main.ts` contains browser behavior.
- `src/style.css` contains the Tailwind theme and shared styles. Reuse existing theme colors and component classes when updating the page.
- `public/` contains files served directly from the site root, such as `/favicon.png`.

## Development and verification

- `bun install` installs dependencies from the checked-in `bun.lock`.
- `bun run dev` starts the Vite development server.
- `bun run build` runs the TypeScript check and writes the production site to `dist/`. Run it after changes to the site or build configuration.
- `bun run preview` serves the production build for local verification.

## Deployment

- Deploy to Cloudflare Pages as a static site. For Git builds, use `bun run build` and publish `dist/`. For direct uploads, upload the whole `dist/` folder, including `assets/`.
- Keep Vite's `base` set to `/` for root-relative `/assets/` URLs. Edit the source files and regenerate `dist/` with the build command.
- When checking a deployment, confirm that the JavaScript and CSS URLs referenced by `index.html` return the expected file types. Cloudflare Pages can serve `index.html` with HTTP `200` when an asset is missing.
