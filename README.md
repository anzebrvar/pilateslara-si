# pilateslara.si

Statična stran Pilates Lara. Zgrajena z [Eleventy](https://www.11ty.dev/), objavljena na GitHub Pages
(vsak push na `main` jo samodejno zgradi in objavi v ~1 minuti, glej zavihek **Actions**).

## Kako urejam besedilo (brez programiranja)

Na github.com odpri datoteko, klikni ikono svinčnika ✏️, popravi in klikni **Commit changes**.

| Kaj spreminjam | Datoteka |
| --- | --- |
| **Urnik / termini** vadb, kratki opisi na domači strani | `src/_data/classes.json` |
| E-pošta, telefon, povezava za prijavo, socialna omrežja | `src/_data/site.json` |
| Naslovi lokacij | `src/_data/locations.json` |
| Cenik | `src/pages/pilates-cenik.md` |
| Opis posamezne vadbe | `src/pages/<ime-vadbe>.md` |
| O meni | `src/pages/moja-zgodba.md` |
| Domača stran (naslov, mnenja) | `src/index.njk` |
| Nov blog zapis | kopiraj `src/blogs/news/je-tvoja-hrbtenica-zdrava.md`, spremeni naslov, datum, besedilo |

Besedila so v Markdownu: `**krepko**`, `* alineja`, `## podnaslov`, `[besedilo povezave](https://...)`.

Slike: naloži v `src/img/` (najbolje `.webp` ali `.jpg`, širina do 1600 px) in uporabi ime brez končnice v polju `image:`.

## Lokalno (za Anžeta)

```sh
npm ci
npm start        # http://localhost:8080
npm run build    # izhod v _site/
```

- URL-ji podstrani ostajajo enaki kot na Shopify (`/pages/...`, `/blogs/news/...`), stari URL-ji trgovine
  preusmerijo na cenik (`src/_data/redirects.json`).
- Kontaktni obrazec: Cloudflare Worker v `worker/` (glej `worker/README.md`); vklop z `form.enabled: true` v `src/_data/site.json`.
- Brez piškotkov, brez analitike, brez zunanjih pisav → ni potrebe po cookie bannerju.
