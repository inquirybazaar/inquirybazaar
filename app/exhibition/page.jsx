import React from 'react'
import Exhibition from './Exhibition'


export const metadata = {
  title: "Virtual Exhibition on Google for Suppliers | Inquiry Bazaar",
  description:
    "Showcase your products on Google 24/7 without stall or travel costs. Target buyers by state or city and get relevant business inquiries with Inquiry Bazaar.",
alternates: {
  canonical: "https://inquirybazaar.com/exhibition",
},
  }


  const exhibitionSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://inquirybazaar.com/exhibition/#webpage",
      url: "https://inquirybazaar.com/exhibition/",
      name: "Virtual Exhibition on Google for Suppliers | Inquiry Bazaar",
      description:
        "Showcase your products on Google 24/7 without stall or travel costs. Target buyers by state or city and get relevant business inquiries with Inquiry Bazaar.",
      isPartOf: {
        "@id": "https://inquirybazaar.com/#website",
      },
      about: {
        "@id": "https://inquirybazaar.com/#organization",
      },
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": "https://inquirybazaar.com/exhibition/#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://inquirybazaar.com/exhibition/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://inquirybazaar.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Exhibition",
          item: "https://inquirybazaar.com/exhibition/",
        },
      ],
    },
  ],
};

export default function page  (){
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(exhibitionSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
    <Exhibition></Exhibition>
    </>
  )
}
