// Kontaktni obrazec pilateslara.si
// POST /kontakt (multipart/form-data ali urlencoded)
//  - Accept: application/json  → JSON odgovor (fetch s strani, CORS za dovoljene origine)
//  - sicer                     → 303 preusmeritev na /pages/hvala ali /pages/kontakt?napaka=...

const LIMITS = { Ime: 100, email: 200, Telefon: 40, Vadba: 100, "Sporočilo": 5000 };
const MIN_FILL_MS = 3000; // hitrejše izpolnjevanje = bot

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim());
    const cors = allowed.includes(origin)
      ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
      : {};

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { ...cors, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Accept", "Access-Control-Max-Age": "86400" } });
    }
    if (url.pathname !== "/kontakt") return new Response("Not found", { status: 404 });
    if (request.method !== "POST") return Response.redirect(env.SITE + "/pages/kontakt", 303);

    const wantsJson = (request.headers.get("Accept") || "").includes("application/json");
    const base = allowed.includes(origin) ? origin : env.SITE; // vrni obiskovalko na isto stran (test ali produkcija)
    const reply = (ok, code, status = ok ? 200 : 400) =>
      wantsJson
        ? Response.json({ ok, code }, { status, headers: cors })
        : Response.redirect(base + (ok ? "/pages/hvala" : `/pages/kontakt?napaka=${code}#obrazec`), 303);

    // Obrazec lahko oddajo samo strani z naše domene (brskalnik vedno pošlje Origin pri POST).
    if (!allowed.includes(origin)) return reply(false, "origin", 403);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (env.RATE) {
      const { success } = await env.RATE.limit({ key: ip });
      if (!success) return reply(false, "prevec", 429);
    }

    let form;
    try { form = await request.formData(); } catch { return reply(false, "oblika"); }
    const result = validate(form, Date.now());
    if (result.spam) return reply(true, "ok"); // botu tiho "uspeh", e-mail ne gre nikamor
    if (result.error) return reply(false, result.error);

    const f = result.fields;
    const subject = `Sporočilo s pilateslara.si: ${f.Vadba || "vprašanje"} (${f.Ime})`;
    const lines = [`Ime: ${f.Ime}`, `E-pošta: ${f.email}`];
    if (f.Telefon) lines.push(`Telefon: ${f.Telefon}`);
    if (f.Vadba) lines.push(`Zanima me: ${f.Vadba}`);
    lines.push("", f["Sporočilo"], "", "—", "Poslano prek obrazca na pilateslara.si. Za odgovor klikni Odgovori.");

    try {
      await env.EMAIL.send({
        to: env.MAIL_TO,
        from: { email: env.MAIL_FROM, name: "Pilates Lara · obrazec" },
        replyTo: { email: f.email, name: f.Ime },
        subject,
        text: lines.join("\n"),
        html: `<div style="font:15px/1.5 sans-serif">${lines.map(esc).join("<br>")}</div>`,
      });
    } catch (err) {
      console.error("send failed", err?.code, err?.message);
      return reply(false, "posiljanje", 502);
    }
    return reply(true, "ok");
  },
};

export function validate(form, now) {
  // honeypot (skrito polje) ali prehitro izpolnjen obrazec
  if (form.get("botcheck")) return { spam: true };
  const t = Number(form.get("_t"));
  if (t && now - t < MIN_FILL_MS) return { spam: true };

  const fields = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = String(form.get(k) ?? "").trim();
    if (v.length > max) return { error: "predolgo" };
    fields[k] = k === "Sporočilo" ? v : v.replace(/[\r\n]+/g, " ");
  }
  if (!fields.Ime || !fields["Sporočilo"]) return { error: "manjka" };
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(fields.email)) return { error: "email" };
  return { fields };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
