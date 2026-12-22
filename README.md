# IoLab Design System

Design system a logo set pre [iolab.sk](https://iolab.sk) a aplikácie IOLab.

**Živá verzia:** https://iolab-fei.github.io/iolab-design-system/ (GitHub Pages z `main`).

## Obsah

| Súbor | Čo to je |
|---|---|
| `tokens.css` | **Jediný zdroj hodnôt** (farby light/dark, písmo, rádiusy) ako CSS premenné `--io-*`. |
| `components.css` | Komponenty pre stránky bez frameworku (`.io-btn`, `.io-input`, `.io-chip`, `.io-card`, `.io-alert`). |
| `adapters/` | Vuetify 4 a Tailwind 3 / 4. Návod: [`adapters/README.md`](adapters/README.md). |
| `examples/` | Ukážky Vuetify 4, Tailwind 3 a Tailwind 4. |
| `design-system.html` | Manuál: tokeny, typografia, komponenty, pravidlá prístupnosti. |
| `logo.html` | Logo set s exportom do SVG a PNG. |
| `artifact/` | Obsah súkromného Claude artefaktu (tokeny a CSS sú generované). |
| `AUDIT.md` | Čo bolo opravené a čo čaká na rozhodnutie. |
| `tools/build.mjs` | Generuje adaptéry z `tokens.css` a kontroluje kontrast (WCAG). |

## Zmena hodnoty

1. Uprav `tokens.css`.
2. `node tools/build.mjs` (vygeneruje adaptéry; pri nedostatočnom kontraste skončí chybou).
3. `node tools/build.mjs --check` overí, že adaptéry sedia so zdrojom.

Súbory v `adapters/` okrem `vuetify.css` a `README.md` sú generované, neupravuj ich ručne. Rovnako `artifact/tokens.json` a `artifact/components/bundle.css`.

## Lokálny vývoj

```bash
python -m http.server 8000
```

Ukážky v `examples/` potrebujú HTTP server (ES moduly). Na Windows môže Python posielať `.js` ako `text/plain`; vtedy použi iný statický server.

## Podpora prehliadačov

Témy stoja na `light-dark()`: Chrome/Edge 123, Firefox 120, Safari 17.5 a novšie.

## License

© IoLab. Logo a brand assets sú vyhradené pre IoLab. Kód komponentov je voľne použiteľný pre vlastné projekty.
