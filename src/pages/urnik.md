---
layout: page.njk
permalink: /pages/urnik.html
title: Urnik in lokacije
eyebrow: Urnik
lead: Skupinske vadbe potekajo v Domžalah in Ljubljani. Vadba traja 55 minut, v času šolskih počitnic in praznikov odpade.
description: "Urnik skupinskih pilates vadb v Domžalah (Studio Ritual, Volfova ulica) in Ljubljani (Luna Studio)."
showContact: true
---

{%- set days = ["Ponedeljek","Torek","Sreda","Četrtek","Petek","Sobota","Nedelja"] %}

<div class="table-wrap">
<table class="timetable">
<thead><tr><th>Dan</th><th>Ura</th><th>Vadba</th><th>Lokacija</th></tr></thead>
<tbody>
{%- for d in days %}{% for c in classes %}{% for s in c.slots %}{% if s.day == d %}{% set l = locations[s.loc] %}
<tr><td>{{ d }}</td><td>{{ s.time }}</td><td><a href="{{ c.url }}">{{ c.title }}</a></td><td>{{ l.town }}, {{ l.name }}</td></tr>
{%- endif %}{% endfor %}{% endfor %}{% endfor %}
</tbody>
</table>
</div>

Individualni treningi potekajo po dogovoru.

## Lokacije

{% for id, l in locations %}
**{{ l.name }}, {{ l.town }}**<br>
{{ l.street }}, {{ l.postal }} {{ l.city }} · [zemljevid]({{ l.maps }})
{% endfor %}
