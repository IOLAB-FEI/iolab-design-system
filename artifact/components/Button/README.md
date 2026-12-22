Tlačidlo spúšťa akciu; na obrazovke je jedno plné (`primary`), ostatné sú `--outlined` alebo `--text`.

- Trieda `io-btn`, varianty `--outlined`, `--text`, `--secondary`, `--tertiary`, `--error`, `--icon`, menšie `--sm`. Element je `<button>`, pri navigácii `<a>`.
- Text je sloveso: „Uložiť zmeny“, „Spustiť“, nie „OK“. Verzálky robí CSS, v texte píš normálne.
- `--error` len na nevratnú akciu, vedľa nej vždy `--text` „Zrušiť“ alebo „Späť“.
- `--icon` musí mať `aria-label`.
- Hover a active miešajú výplň s farbou textu, preto sú vidieť aj na bielom tlačidle v tme. Focus je 2px `io-primary`, odsadenie 2px.
