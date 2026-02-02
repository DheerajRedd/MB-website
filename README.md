# MICROBASE COMPUTERS — Website

Next.js website for MICROBASE COMPUTERS (Hardware, Software & Networking Solutions since 1996).

## Requirements

- **Node.js** 18.18 or later (recommended: 20.x). Check with `node -v`. If you see engine warnings, upgrade Node from [nodejs.org](https://nodejs.org).

## How to run locally (preview)

1. **Install dependencies** (first time only; run from the project folder):

   ```bash
   cd "c:\Users\Dheeraj R\Desktop\MicrobaseComp"
   npm install
   ```

2. **Start the development server**:

   ```bash
   npm run dev
   ```

3. **Open in your browser**:

   - Go to: **http://localhost:3000**
   - The site will hot-reload when you edit files.

4. **Stop the server**: Press `Ctrl+C` in the terminal.

If `next` is not recognized, the scripts use the local Next.js binary (`node node_modules/next/dist/bin/next`), so ensure `npm install` has finished and you are in the project directory.

## Build for production

```bash
npm run build
npm start
```

Then open **http://localhost:3000** (production build).

## Logo

- The site uses **`public/logo-microbase.svg`** (red “M” + “ICROBASE COMPUTERS” on dark background) in the header (top left on every page) and footer.
- To use your own logo image (e.g. the PNG with the geometric red M): save it as **`public/logo-microbase.png`**, then in `src/components/Header.tsx`, `src/components/Footer.tsx`, and `src/app/page.tsx` change `src="/logo-microbase.svg"` to `src="/logo-microbase.png"`.

## Pages

- **Home** — Hero, about, solutions teaser, partners
- **Solutions** — Enterprise, SOHO, Institutions & Defense
- **Services** — AMC, hardware, software, support
- **Products** — Catalogue categories (full 500+ products can be added later)
- **Contact** — Placeholder for address, phone, email, form

See **WEBSITE_PLAN.md** for full plan and future enhancements.
