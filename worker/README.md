# pilateslara-forms (Cloudflare Worker)

Sprejme kontaktni obrazec s pilateslara.si in ga pošlje na e-pošto prek Cloudflare `send_email`
(brezplačno, samo na naslove, potrjene v Email Routingu). Brez ključev v HTML-ju.

- `POST https://forms.pilateslara.si/kontakt`
- z `Accept: application/json` → `{ok, code}` + CORS za dovoljene origine (fetch s strani)
- brez → `303` na `/pages/hvala` ali `/pages/kontakt?napaka=<koda>` (deluje tudi brez JS)
- zaščita: Origin, honeypot `botcheck`, čas izpolnjevanja `_t` (≥ 3 s), dolžine, 5 oddaj/min na IP
- `replyTo` = pošiljateljica → Lara v Gmailu klikne Odgovori

## Prvič

```sh
npm ci
npx wrangler login                      # enkrat
npx wrangler email sending enable pilateslara.si   # doda DNS zapise za pošiljanje
npm run deploy                          # ustvari tudi forms.pilateslara.si
```

## Ko Lara potrdi pilatesbylara@gmail.com v Email Routingu

V `wrangler.jsonc` dodaj naslov v `allowed_destination_addresses`, nastavi `vars.MAIL_TO` in `npm run deploy`.

## Testi

`npm test` (validacija), `npx wrangler tail` (živi logi).
