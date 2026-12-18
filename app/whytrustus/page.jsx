import Why from "./why";


export const metadata = {
  title: "Why Trust Us for Exclusive B2B Leads | Inquiry Bazaar",
  description:
    "See why businesses choose Inquiry Bazaar: exclusive B2B leads sent directly to your phone and email, no sharing with competitors and full lead ownership.",
  alternates: {
    canonical: "https://inquirybazaar.com/whytrustus",
  },
};

const whyTrustUsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://inquirybazaar.com/whytrustus/#webpage",
      "url": "https://inquirybazaar.com/whytrustus/",
      "name": "Why Trust Us for Exclusive B2B Leads | Inquiry Bazaar",
      "description":
        "See why businesses choose Inquiry Bazaar: exclusive B2B leads sent directly to your phone and email, no sharing with competitors and full lead ownership.",
      "isPartOf": {
        "@id": "https://inquirybazaar.com/#website"
      },
      "about": {
        "@id": "https://inquirybazaar.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://inquirybazaar.com/whytrustus/#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://inquirybazaar.com/whytrustus/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://inquirybazaar.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Why Trust Us",
          "item": "https://inquirybazaar.com/whytrustus/"
        }
      ]
    }
  ]
};

export default function Page() {
  return(
  <>

  <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(whyTrustUsSchema).replace(/</g, "\\u003c"),
  }}
/>
    <Why/>
    </>
  )
}