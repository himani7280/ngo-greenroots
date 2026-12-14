# GreenRoots Foundation — Environment & Nature Conservation NGO

Next.js 16 + Tailwind v4 + Framer Motion. Content lives in `data/data.json` (same
`Environment → fonts / templateComponents / sections.<Section>.variants.<Variant>` format as the
Investment template). `templateComponents["template-1"].pages` decides which components render on
each route; `components/PageRenderer.tsx` maps those names to React components.

    npm install
    npm run dev -- -p 3001
