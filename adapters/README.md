# Adaptéry

Všetky stoja na [`../tokens.css`](../tokens.css). Skopíruj do projektu `tokens.css` a priečinok `adapters/` (napr. do `src/iolab/`), alebo ich ťahaj ako git závislosť.

## Vuetify 4

```ts
import 'vuetify/styles';
import './iolab/tokens.css';
import './iolab/adapters/vuetify.css';
import { iolabVuetify } from './iolab/adapters/vuetify.js';

export default createVuetify(iolabVuetify);
```

- `vuetify.js` obsahuje témy `light` a `dark` a `defaults`. Nemá žiadne importy.
- `vuetify.css` rieši, čo sa z JS nedá: písmo (`--v-font-body`), 6px na tlačidlách a poliach, okrúhle ikonové tlačidlá, focus obrys, kontrast obrysu polí a tlačidiel, farbu oddeľovačov (`v-divider`).
- Tlmený text: `text-medium-emphasis`. Cyan text alebo ikona na svetlom: `text-tertiary-text`, nikdy `color="tertiary"`.
- `surface-variant` / `on-surface-variant` sú vo Vuetify invertovaná plocha (tooltip, snackbar), preto sa tlmený text v tokenoch volá `on-surface-muted`.

### Návrh pre `open-modelica-app`

Dnešný `frontend/src/plugins/vuetify.ts` je kópia starého configu (pre Vuetify 3). Nahradenie:

```ts
import { iolabThemes, iolabDefaults } from '@/iolab/adapters/vuetify.js'; // typy sú vo vuetify.d.ts

export default createVuetify({
  components: { VNumberInput },
  locale: { adapter: createVueI18nAdapter({ i18n, useI18n }) },
  display: { mobileBreakpoint: 'lg' },
  theme: { defaultTheme: 'light', themes: iolabThemes },
  defaults: { ...iolabDefaults, VDataTable: { mobileBreakpoint: 'lg' } },
});
```

Chyby, ktoré tým zmiznú alebo ich treba opraviť v appke:

| Kde | Problém | Riešenie |
|---|---|---|
| `vuetify.ts` | `on-tertiary: #ffffff` na cyane, kontrast 1,6:1 | adaptér (navy) |
| `vuetify.ts` | chýba `warning`, `info`, `success`, `surface-variant` → predvolené Material farby | adaptér |
| `vuetify.ts` | `text-caption` vo Vuetify 4 neexistuje (tlačidlá a podnadpisy kariet) | adaptér (`text-label-medium`) |
| šablóny | `text-caption` (2×), `text-subtitle-2` (3×) vo v4 nič nerobia | `text-body-small`, `text-title-small` |
| šablóny | `color="accent"` nie je v téme | zvoliť existujúcu rolu |
| `ModelTable.vue` | `color="tertiary"` na ikone, 1,5:1 | `tertiary-text` |

## Tailwind 3

```js
// tailwind.config.js
module.exports = { presets: [require('./src/iolab/adapters/tailwind.preset.cjs')], content: [...] };
```

Do stránky načítaj `tokens.css`. Triedy: `bg-surface`, `text-on-surface-muted`, `border-outline-variant`, `rounded-control`, `rounded-card`, aj s priehľadnosťou (`bg-primary/[.12]`). Tému prepína `data-theme`, `dark:` varianty netreba.

## Tailwind 4

```css
@import "tailwindcss";
@import "./iolab/tokens.css";
@import "./iolab/adapters/tailwind.css";
```
