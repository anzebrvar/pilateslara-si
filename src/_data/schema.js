import site from "./site.json" with { type: "json" };
import locations from "./locations.json" with { type: "json" };
import classes from "./classes.json" with { type: "json" };


export default {
  "@context": "https://schema.org",
  "@type": ["SportsActivityLocation", "LocalBusiness"],
  "@id": site.url + "/#business",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: site.url + "/img/logo.png",
  image: site.url + "/img/og.jpg",
  email: site.email,
  telephone: site.phoneIntl,
  priceRange: "€€",
  areaServed: ["Domžale", "Ljubljana"],
  sameAs: Object.values(site.social),
  address: { "@type": "PostalAddress", streetAddress: locations.ritual.street, postalCode: locations.ritual.postal, addressLocality: locations.ritual.city, addressCountry: "SI" },
  department: Object.entries(locations).map(([id, l]) => ({
    "@type": "SportsActivityLocation",
    name: `${site.name}, ${l.name}`,
    address: { "@type": "PostalAddress", streetAddress: l.street, postalCode: l.postal, addressLocality: l.city, addressCountry: "SI" },
  })),
  makesOffer: classes.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.title, url: site.url + c.url } })),
  founder: { "@type": "Person", name: "Lara", jobTitle: "Licencirana inštruktorica pilatesa" },
};
