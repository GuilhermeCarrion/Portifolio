# Portfólio · Guilherme Carrion

Site pessoal: projetos contados como problema → solução → resultado (Moven, DevLog e projetos de automação e IA).

- Next.js (App Router) com exportação estática: `npm run build` gera a pasta `out/`.
- Hero com um campo de pontos em canvas 2D (`src/components/DotField.tsx`), que pausa fora da tela e respeita `prefers-reduced-motion`.
- O resto da página é HTML e CSS; as revelações ao rolar usam `animation-timeline: view()`, sem JavaScript.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # site estático em out/
```
