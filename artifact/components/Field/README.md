Pole formulára: label nad vstupom, voliteľná pomoc alebo chyba pod ním.

- Obal `io-field`, vnútri `<label for>`, `io-input` (input, select, textarea) a `io-help`.
- Chybu zapína `aria-invalid="true"`; text chyby daj do `io-help` a prepoj cez `aria-describedby`. Povedz, čo má človek urobiť: „Zadaj kladné číslo.“
- Obrys je `io-outline` (aspoň 3:1), nie `io-outline-variant`.
- Placeholder nenahrádza label.
