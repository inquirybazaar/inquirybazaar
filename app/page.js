import HeroWrapper from "@/components/Landingpage/HeroWrapper";

// import StickyOfferButton from "@/components/socialicons/stickybutton";
// import Lead from "@/components/Landingpage/Lead";
const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://inquirybazaar.com/#organization",
      name: "Inquiry Bazaar",
      alternateName: "Inquiry Bazaar Pvt Ltd",
      url: "https://inquirybazaar.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://inquirybazaar.com/logocheck.png",
      },
      image: "https://inquirybazaar.com/logocheck.png",
      description:
        "Inquiry Bazaar is an industrial B2B marketplace in India connecting manufacturers, suppliers, wholesalers and buyers.",
      telephone: "+91 7303486777",
      email: "care@inquirybazaar.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Office No. 605-606, 6th Floor, Best Business Park, Netaji Subhash Place",
        addressLocality: "Delhi",
        addressRegion: "Delhi",
        postalCode: "110034",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.facebook.com/people/Inquiry-Bazaar/61562989183794/",
        "https://www.instagram.com/inquirybazaar/",
        "https://www.linkedin.com/company/inquiry-bazaar/",
        "https://www.youtube.com/@inquirybazaar",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91 7303486777",
        email: "care@inquirybazaar.com",
        contactType: "customer support",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://inquirybazaar.com/#website",
      url: "https://inquirybazaar.com/",
      name: "Inquiry Bazaar",
      alternateName: "Inquiry Bazaar B2B Marketplace",
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://inquirybazaar.com/#organization",
      },
    },
  ],
};

export default function Page() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c"),
        }}
      />
      {/* <StickyOfferButton></StickyOfferButton> */}
      {/* <Lead></Lead> */}

      <div className="pt-[52px] md:pt-[168px]">


      <HeroWrapper />
      </div>
   
    
    </div>
  );
} 