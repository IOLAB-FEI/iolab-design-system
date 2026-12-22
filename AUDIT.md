# Audit a rozdiely, verzia 1.1.0

Stav k 22. 12. 2026. Kontrasty sú podľa WCAG 2: text 4,5:1, obrysy ovládacích prvkov a focus 3:1.

## Čo bolo zlé v systéme (opravené)

| Problém | Bolo | Je |
|---|---|---|
| Cyan ako text (nadpisky, chipy) na svetlom | 1,4 až 1,6:1 | nový `tertiary-text`, aspoň 4,5:1 |
| `outline` ako farba vedľajšieho textu | 3,5 až 4,5:1 | nový `on-surface-muted` |
| Biela na `success` | 2,9:1 | tmavšia zelená |
| `success`, `info`, `warning` ako text na vlastnom odtieni | 2,5 / 4,1 / 4,1:1 | tmavšie odtiene |
| Obrys polí a focus | 1,7:1 a 1,5:1 | `outline`; plný 2px `primary` |
| Tmavá téma: karta tmavšia ako stránka (naopak ako vo svetlej) | `surface` pod `background` | karta je svetlejšia v oboch |
| `tertiary-container` bol fialový, hoci tertiary je cyan | `#e8defc` / `#4a435b` | cyan odtiene |
| Hover hlavného tlačidla v tme nebolo vidieť (zosvetlenie bielej) | `brightness(1.1)` | primiešanie farby textu |
| Chýbal disabled, chybový stav poľa, focus tlačidiel | nič | doplnené |
| Hodnoty v troch kópiách (CSS, JS, config) | rozchádzali sa | jeden `tokens.css`, zvyšok generovaný |

### Vuetify config

- `warning`, `info`, `success` a `surface-variant` boli iba v manuáli, v configu chýbali. Appky mali predvolené Material farby.
- `rounded="md"` je vo Vuetify 4px, manuál tvrdil 6px.
- Trieda `text-caption` vo Vuetify 4 neexistuje.
- Config importoval `vue-i18n` a `./i18n`, mimo pôvodnej appky by nefungoval.
- Podnadpis karty bol stlmený dvakrát.
- `v-divider` sa kreslil farbou textu: téma má `border-opacity: 1` a Vuetify 4.4.1 ho používa ako priehľadnosť oddeľovača, ktorý nemá vlastnú farbu. Teraz `outline-variant`; `color` na oddeľovači platí ďalej.
- Obrys `outlined` tlačidla mal farbu textu namiesto `outline` (ako `.io-btn--outlined`). Platí pre `primary` a tlačidlá v `v-btn-toggle`; iné farby (napr. `error`) si obrys nechávajú.
- Ikonové tlačidlá boli 6px štvorce namiesto kruhu (ako `.io-btn--icon`). Explicitné `rounded` platí ďalej, šípky vo `v-number-input` sa nemenia.

### Logo

- PNG export kreslil písmená náhradným fontom, ak DM Sans nebol nainštalovaný v počítači. **PNG stiahnuté doteraz skontroluj, najmä tie pre tlač.** Font je teraz vložený do súboru.

## Web iolab.sk (vetva `feature/align-design-system`)

Opravené:

- Farby, rádiusy a Tailwind berie z kópie `tokens.css` a presetu, nie z vlastných hex hodnôt.
- Vedľajší text (`--ink3`) mal 3,9 až 4,2:1. Teraz prechádza, zmerané na 11 stránkach. Pod limitom sú len ozdobné bodky a veľké „404“.
- `success`, `info` a `warning` v štítkoch publikácií a prác sú čitateľné.
- Pätička a lightbox prepínajú celú tmavú sadu cez `data-theme="dark"`, bez samostatných `*-dark` premenných.
- Karty 12px → 8px, viditeľný focus, animácia rešpektuje `prefers-reduced-motion`.
- Admin (`/admin`): prihlásenie, lišta, náhľad obsahu a pole slugu berú farby z tokenov. Samotné rozhranie Decap CMS má vlastné farby, tie sa nastaviť nedajú.

## Rozhodol používateľ

- Jediný design manuál je `design-system.html`, iný netreba porovnávať (22. 12. 2026).

## Čaká na rozhodnutie

1. **Názov.** Manuál píše „IoLab“, web a artefakt „IOLab“.
2. **Rádius kariet.** Systém má 8px, web mal 12px. Zmena je jeden riadok: `--io-radius-card`.
3. **Tmavá téma webu.** Web ju nemá. Tokeny sú pripravené, treba skontrolovať obrázky a biele podklady.
4. **Drobný text na webe.** Približne 60 miest má 9 až 11px, systém má minimum 12px.
5. **Horizontálne logo** v `logo.html` je totožné so základným, „ikona vedľa textu“ nikdy nevznikla.
6. **Podklady loga** (krémová `#f5f1e8`) nie sú farby systému (`#efeeeb`).
7. **Google Fonts.** Web posiela IP návštevníkov Googlu. Bezpečnejšie je hostovať DM Sans u seba.
8. **Nepoužité komponenty webu** `ProjectCard`, `FeatureCard`, `ThesisCard`, `ProjectListItem`: prvé tri majú starú paletu. Zmazať?
9. **`open-modelica-app`** treba prepnúť na adaptér, postup je v `adapters/README.md`.

## Rozhodnuté bez pýtania

- Tmavé `primary` ostáva biele. Odkazy sú preto podčiarknuté.
- Web má kópiu tokenov, nie git závislosť, aby sa nemenil Docker build. Pri zmene ju treba skopírovať znova.
- Prepínače vo Vuetify majú `primary` namiesto `secondary`, zapnutý stav vyzeral ako vypnutý.
- Témy potrebujú Chrome/Edge 123, Firefox 120 alebo Safari 17.5. V starších sa farby nezobrazia.
