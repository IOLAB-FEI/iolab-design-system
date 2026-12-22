Vizuálny jazyk IOLab (Interaktívne Online Laboratórium, FEI STU) pre web iolab.sk aj aplikácie. Tokeny majú prefix `io-`, v CSS sú to premenné `--io-*`.

## Farby

- Stránka je `io-background`, karty, lišty a dialógy `io-surface`. Karta je vždy svetlejšia ako stránka, aj v tmavej téme. Vnorené plochy: `io-surface-container-*`.
- Text je `io-on-surface`, vedľajší text `io-on-surface-muted`.
- `io-primary` (navy, v tme biela) je jedna hlavná akcia na obrazovke, `io-secondary` pokojnejšie prvky.
- `io-tertiary` je cyan z loga: výplň a dekorácia. Ako text alebo ikona má na svetlom kontrast len 1,5:1, vtedy použi `io-tertiary-text`.
- `io-outline` je obrys ovládacích prvkov, `io-outline-variant` ozdobná čiara. Ani jeden nie je farba textu.
- Stavy: `io-success`, `io-info`, `io-warning`, `io-error`. Stav vždy pomenuj aj slovom.
- Na plnú výplň patrí text `io-on-<rola>`, na `io-<rola>-container` text `io-on-<rola>-container`.

## Typografia

- Všetko je DM Sans, kód a namerané hodnoty DM Mono. Obe sú na Google Fonts.
- Štýly: `display`, `headline`, `title`, `body-lg`, `body`, `body-sm`, `label`. Najmenší text je `label` (12px).
- Verzálky len na tlačidlách a krátkych štítkoch nad titulkom, s prestrkaním 0,05 až 0,08em.

## Tvar a rozloženie

- Rozostupy sú násobky 4px.
- Tlačidlá a polia `io-radius-control`, karty a alerty `io-radius-card`, chipy `io-radius-pill`.
- Hierarchiu robí plocha a 1px čiara. Tieň `io-shadow-overlay` majú iba prvky nad stránkou (menu, dialóg, toast).

## Stavy a pohyb

- Focus je plný 2px obrys `io-primary` s odsadením 2px.
- Hover primieša do výplne 12 % farby textu, active 20 %. Disabled má priehľadnosť 45 %.
- Odkaz v texte je podčiarknutý, v tme má rovnakú farbu ako text.
- Prechody sú krátke (0,15 s, iba pozadie) a pri `prefers-reduced-motion` sa vypnú.

## Texty

- Slovensky, tykáme, vecne: „Zadaj kladné číslo.“, „Skontroluj sieť alebo skús znova.“
- Tlačidlo je sloveso: „Spustiť“, „Uložiť zmeny“, „Vymazať lab“.
- Bez emoji.

## Logo

- `favicon.svg` je značka io / LAB na navy podklade, `white-full.svg` plné logo len na tmavé plochy.
- Ďalšie varianty a farby exportuje [stránka s logom](https://iolab-fei.github.io/iolab-design-system/logo.html). Logo neprekresľuj ani neprefarbuj.

## Použitie v kóde

- Zdroj pravdy je `tokens.css` v repozitári `IOLAB-FEI/iolab-design-system`. Hodnotu meň tam; `node tools/build.mjs` z nej urobí adaptéry aj tokeny tejto stránky a skontroluje kontrast.
- Čisté HTML: `tokens.css` + `components.css`, tému prepína `data-theme="light | dark | auto"`.
- Vuetify 4: `adapters/vuetify.js` + `adapters/vuetify.css`. Tlmený text je tam `text-medium-emphasis`.
- Tailwind 3: `adapters/tailwind.preset.cjs`. Tailwind 4: `adapters/tailwind.css`.
