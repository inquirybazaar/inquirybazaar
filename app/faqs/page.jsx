export const metadata = {
  title: "FAQs: B2B Buyer & Supplier Questions | Inquiry Bazaar",
  description:
    "Find answers to common questions about Inquiry Bazaar, including free registration, product listing, business inquiries, premium plans and account security.",
  alternates: {
    canonical: "https://inquirybazaar.com/faqs",
  },
  };


  const faqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": "https://inquirybazaar.com/faqs/#webpage",
      url: "https://inquirybazaar.com/faqs/",
      name: "FAQs: B2B Buyer & Supplier Questions | Inquiry Bazaar",
      description:
        "Find answers to common questions about Inquiry Bazaar, including free registration, product listing, business inquiries, premium plans and account security.",
      isPartOf: {
        "@id": "https://inquirybazaar.com/#website",
      },
      about: {
        "@id": "https://inquirybazaar.com/#organization",
      },
      inLanguage: "en-IN",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Inquiry Bazaar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inquiry Bazaar is a dedicated B2B business platform that connects buyers and suppliers across India. It helps businesses showcase their products and services while enabling buyers to post their requirements and receive relevant inquiries. Our goal is to simplify business networking and help companies grow through meaningful connections.",
          },
        },
        {
          "@type": "Question",
          name: "How does Inquiry Bazaar work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inquiry Bazaar works as a lead generation and business matchmaking platform. Buyers post their requirements, and suppliers can respond with their offerings. At the same time, businesses can create profiles and list their products, making it easier for potential customers to discover and contact them directly.",
          },
        },
        {
          "@type": "Question",
          name: "Is Inquiry Bazaar free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Inquiry Bazaar offers free registration for all users. However, we may provide optional premium plans that offer additional benefits such as higher visibility, priority listing, and increased inquiries to help businesses grow faster.",
          },
        },
        {
          "@type": "Question",
          name: "Who can join Inquiry Bazaar?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inquiry Bazaar is open to all types of businesses, including manufacturers, suppliers and wholesalers, distributors, service providers, startups and MSMEs. Any business looking to expand its reach and connect with potential buyers can join the platform.",
          },
        },
        {
          "@type": "Question",
          name: "How can I receive business inquiries?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Once you create your profile and list your products or services, buyers can find you and contact you directly. Additionally, you can respond to buyer requirements posted on the platform, increasing your chances of receiving relevant business inquiries and leads.",
          },
        },
        {
          "@type": "Question",
          name: "Are the inquiries on Inquiry Bazaar verified?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inquiry Bazaar strives to maintain a reliable platform; however, we do not guarantee the authenticity of every inquiry. Users are encouraged to perform their own due diligence and verification before entering into any business transaction.",
          },
        },
        {
          "@type": "Question",
          name: "Can I list multiple products or services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, you can list multiple products and services under your business profile. This increases your visibility and helps you attract a wider range of potential customers.",
          },
        },
        {
          "@type": "Question",
          name: "Does Inquiry Bazaar participate in transactions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No, Inquiry Bazaar is only a platform for connecting buyers and sellers. We do not participate in negotiations, payments, deliveries, or transactions. All dealings are carried out directly between the parties involved.",
          },
        },
        {
          "@type": "Question",
          name: "How does Inquiry Bazaar help my business grow?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Inquiry Bazaar helps businesses grow by increasing online visibility, generating qualified leads, connecting with new customers and expanding market reach across regions. It acts as a digital bridge between businesses and opportunities.",
          },
        },
        {
          "@type": "Question",
          name: "Is my personal and business information secure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we use industry-standard security practices to protect your information. While we take all reasonable steps to safeguard your data, users are also advised to keep their login credentials confidential and secure.",
          },
        },
        {
          "@type": "Question",
          name: "Can I upgrade my account to get more benefits?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Inquiry Bazaar offers premium membership options that provide enhanced visibility, better ranking in search results, and access to more inquiries, helping you gain a competitive advantage.",
          },
        },
        {
          "@type": "Question",
          name: "How can I update or edit my business information?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can easily update or modify your business details by logging into your account dashboard. Keeping your information updated ensures better visibility and more accurate inquiries.",
          },
        },
        {
          "@type": "Question",
          name: "Can I delete or deactivate my account?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, you can request to deactivate or delete your account at any time. However, certain information may be retained for legal or compliance purposes as per applicable laws.",
          },
        },
        {
          "@type": "Question",
          name: "Is Inquiry Bazaar available across India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Inquiry Bazaar is a pan-India platform, allowing businesses from any city or region to connect, collaborate, and grow without geographical limitations.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://inquirybazaar.com/faqs/#breadcrumb",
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
          name: "FAQs",
          item: "https://inquirybazaar.com/faqs/",
        },
      ],
    },
  ],
};

export default function FAQs() {
  return (

    <>
    
    <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
  }}
/>
    <div className="bg-gray-50 py-10 px-4 md:px-10 mt-10 md:mt-30">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6 md:p-10 space-y-6">

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Frequently Asked Questions (FAQs) – Inquiry Bazaar
        </h1>

        {/* FAQ ITEM */}
        <div>
          <h2 className="font-semibold text-gray-800">1. What is Inquiry Bazaar?</h2>
          <p className="text-gray-600 mt-1">
            Inquiry Bazaar is a dedicated B2B business platform that connects buyers and suppliers across India. It helps businesses showcase their products and services while enabling buyers to post their requirements and receive relevant inquiries. Our goal is to simplify business networking and help companies grow through meaningful connections.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">2. How does Inquiry Bazaar work?</h2>
          <p className="text-gray-600 mt-1">
            Inquiry Bazaar works as a lead generation and business matchmaking platform. Buyers post their requirements, and suppliers can respond with their offerings. At the same time, businesses can create profiles and list their products, making it easier for potential customers to discover and contact them directly.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">3. Is Inquiry Bazaar free to use?</h2>
          <p className="text-gray-600 mt-1">
            Yes, Inquiry Bazaar offers free registration for all users. However, we may provide optional premium plans that offer additional benefits such as higher visibility, priority listing, and increased inquiries to help businesses grow faster.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">4. Who can join Inquiry Bazaar?</h2>
          <p className="text-gray-600 mt-1">
            Inquiry Bazaar is open to all types of businesses, including:
          </p>

          <ul className="list-disc pl-6 text-gray-600 mt-2 space-y-1">
            <li>Manufacturers</li>
            <li>Suppliers and wholesalers</li>
            <li>Distributors</li>
            <li>Service providers</li>
            <li>Startups and MSMEs</li>
          </ul>

          <p className="text-gray-600 mt-2">
            Any business looking to expand its reach and connect with potential buyers can join the platform.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">5. How can I receive business inquiries?</h2>
          <p className="text-gray-600 mt-1">
            Once you create your profile and list your products or services, buyers can find you and contact you directly. Additionally, you can respond to buyer requirements posted on the platform, increasing your chances of receiving relevant business inquiries and leads.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">6. Are the inquiries on Inquiry Bazaar verified?</h2>
          <p className="text-gray-600 mt-1">
            Inquiry Bazaar strives to maintain a reliable platform; however, we do not guarantee the authenticity of every inquiry. Users are encouraged to perform their own due diligence and verification before entering into any business transaction.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">7. Can I list multiple products or services?</h2>
          <p className="text-gray-600 mt-1">
            Yes, you can list multiple products and services under your business profile. This increases your visibility and helps you attract a wider range of potential customers.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">8. Does Inquiry Bazaar participate in transactions?</h2>
          <p className="text-gray-600 mt-1">
            No, Inquiry Bazaar is only a platform for connecting buyers and sellers. We do not participate in negotiations, payments, deliveries, or transactions. All dealings are carried out directly between the parties involved.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">9. How does Inquiry Bazaar help my business grow?</h2>
          <p className="text-gray-600 mt-1">
            Inquiry Bazaar helps businesses grow by:
          </p>

          <ul className="list-disc pl-6 text-gray-600 mt-2 space-y-1">
            <li>Increasing online visibility</li>
            <li>Generating qualified leads</li>
            <li>Connecting with new customers</li>
            <li>Expanding market reach across regions</li>
          </ul>

          <p className="text-gray-600 mt-2">
            It acts as a digital bridge between businesses and opportunities.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">10. Is my personal and business information secure?</h2>
          <p className="text-gray-600 mt-1">
            Yes, we use industry-standard security practices to protect your information. While we take all reasonable steps to safeguard your data, users are also advised to keep their login credentials confidential and secure.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">11. Can I upgrade my account to get more benefits?</h2>
          <p className="text-gray-600 mt-1">
            Yes, Inquiry Bazaar offers premium membership options that provide enhanced visibility, better ranking in search results, and access to more inquiries, helping you gain a competitive advantage.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">12. How can I update or edit my business information?</h2>
          <p className="text-gray-600 mt-1">
            You can easily update or modify your business details by logging into your account dashboard. Keeping your information updated ensures better visibility and more accurate inquiries.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">13. Can I delete or deactivate my account?</h2>
          <p className="text-gray-600 mt-1">
            Yes, you can request to deactivate or delete your account at any time. However, certain information may be retained for legal or compliance purposes as per applicable laws.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">14. Is Inquiry Bazaar available across India?</h2>
          <p className="text-gray-600 mt-1">
            Yes, Inquiry Bazaar is a pan-India platform, allowing businesses from any city or region to connect, collaborate, and grow without geographical limitations.
          </p>
        </div>

      </div>
    </div>

  </>
  );
}