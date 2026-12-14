---
layout: page.njk
permalink: /pages/kontakt.html
title: Kontakt
heading: Piši mi
eyebrow: Kontakt
lead: Za prijavo na vadbo uporabi prijavni obrazec, za vprašanja, individualne treninge in darilne bone pa mi piši ali me pokliči.
description: "Kontakt Pilates Lara: e-pošta, telefon in prijava na vadbo pilatesa v Domžalah in Ljubljani."
---

<p><a class="btn" href="{{ site.booking }}" rel="noopener">Prijava na skupinsko vadbo</a></p>

{% include "contact-form.njk" %}

**E-pošta:** [{{ site.email }}](mailto:{{ site.email }})<br>
**Telefon:** [{{ site.phone }}]({{ "tel:" + site.phoneIntl }})<br>
**Instagram:** [@pilatesbylara]({{ site.social.instagram }})

Lokacije vadb so na strani [Urnik in lokacije](/pages/urnik).
