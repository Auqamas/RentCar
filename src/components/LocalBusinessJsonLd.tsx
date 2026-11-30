import { serviceAreas, site } from "@/lib/site";
import { siteUrl } from "@/lib/paths";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: site.name,
    description: site.description,
    url: siteUrl(),
    telephone: site.phone,
    image: `${siteUrl().replace(/\/$/, "")}/logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area.name}, Lahore`,
    })),
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "$$",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
