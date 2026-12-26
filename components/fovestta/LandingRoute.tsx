import { getLandingPage, OFFICE } from "@/lib/landing-pages-data";
import { LandingPageView } from "./LandingPageView";

const SITE = "https://www.fovestta.com";

/** Server wrapper: renders a landing page plus its FAQ, breadcrumb and software JSON-LD. */
export function LandingRoute({ path }: { path: string }) {
  const page = getLandingPage(path);
  const url = `${SITE}${page.path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `Fovestta™ - ${page.label}`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "HRMS",
      operatingSystem: "Web, Android, iOS",
      url,
      description: page.seoDescription,
      provider: {
        "@type": "Organization",
        name: "Fovestta™",
        url: SITE,
        email: OFFICE.email,
        telephone: OFFICE.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: OFFICE.street,
          addressLocality: OFFICE.city,
          addressRegion: OFFICE.region,
          postalCode: OFFICE.postalCode,
          addressCountry: "IN",
        },
      },
      ...(page.areas ? { areaServed: page.areas.map((name) => ({ "@type": "Place", name })) } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <LandingPageView page={page} />
    </>
  );
}
