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
  const faqs = [
    {
      question: "What is Inquiry Bazaar?",
      answer: (
        <p>
          Inquiry Bazaar is an online B2B platform in India that connects buyers
          and suppliers. Suppliers list their products and services. Buyers post
          what they need and receive inquiries. It helps businesses find new
          customers and build useful contacts.
        </p>
      )
    },
    {
      question: "How does Inquiry Bazaar work?",
      answer: (
        <>
          <p>
            Inquiry Bazaar connects buyers and suppliers in four steps:
          </p>
          <ol className="list-decimal pl-6 mt-2 space-y-1">
            <li>A supplier creates a business profile and lists products or services.</li>
            <li>A buyer searches the listings or posts a requirement.</li>
            <li>Suppliers reply to the requirement, or buyers contact suppliers directly.</li>
            <li>The buyer and supplier then finalise the deal themselves.</li>
          </ol>
        </>
      )
    },
    {
      question: "Is Inquiry Bazaar free to use?",
      answer: (
        <p>
          Yes. Registration on Inquiry Bazaar is free for everyone. Paid
          premium plans are optional. They give extra benefits such as higher
          visibility, priority listing and more inquiries.
        </p>
      )
    },
    {
      question: "Who can join Inquiry Bazaar?",
      answer: (
        <>
          <p>Any business in India can join Inquiry Bazaar, including:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Manufacturers</li>
            <li>Suppliers and wholesalers</li>
            <li>Distributors</li>
            <li>Service providers</li>
            <li>Startups and MSMEs</li>
          </ul>
          <p className="mt-2">
            If your business wants to reach more buyers, you can register.
          </p>
        </>
      )
    },
    {
      question: "How can I receive business inquiries on Inquiry Bazaar?",
      answer: (
        <p>
          Create a business profile and list your products or services. Buyers
          can then find you and contact you directly. You can also reply to
          buyer requirements posted on the platform. Complete and up-to-date
          listings make it easier for the right buyers to find you.
        </p>
      )
    },
    {
      question: "Are the inquiries on Inquiry Bazaar verified?",
      answer: (
        <p>
          Inquiry Bazaar works to keep the platform reliable, but it does not
          guarantee that every inquiry is genuine. Before you do business,
          check the other party's details yourself, such as their GST
          registration, address and past work.
        </p>
      )
    },
    {
      question: "Can I list more than one product or service?",
      answer: (
        <p>
          Yes. You can list many products and services under one business
          profile on Inquiry Bazaar. More listings give buyers more ways to
          find you.
        </p>
      )
    },
    {
      question: "Does Inquiry Bazaar take part in transactions?",
      answer: (
        <p>
          No. Inquiry Bazaar only connects buyers and suppliers. It does not
          take part in negotiations, payments, deliveries or transactions.
          Buyers and suppliers deal directly with each other and are
          responsible for their own agreements.
        </p>
      )
    },
    {
      question: "How does Inquiry Bazaar help my business grow?",
      answer: (
        <>
          <p>Inquiry Bazaar helps your business grow by:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Making your business easier to find online</li>
            <li>Bringing you qualified leads</li>
            <li>Connecting you with new customers</li>
            <li>Helping you reach buyers in other cities and states</li>
          </ul>
        </>
      )
    },
    {
      question: "Is my personal and business information safe?",
      answer: (
        <p>
          Inquiry Bazaar uses industry-standard security practices to protect
          your information. No system is completely risk-free, so keep your
          password private and never share your login details.
        </p>
      )
    },
    {
      question: "Can I upgrade my account for more benefits?",
      answer: (
        <p>
          Yes. Inquiry Bazaar offers premium membership plans. They give you
          better visibility, a higher position in search results and access
          to more inquiries.
        </p>
      )
    },
    {
      question: "How do I update my business information?",
      answer: (
        <p>
          Log in to your Inquiry Bazaar account and open your dashboard. There
          you can edit your business details, products and contact information.
          Accurate information helps buyers trust your listing and send more
          relevant inquiries.
        </p>
      )
    },
    {
      question: "Can I delete or deactivate my account?",
      answer: (
        <p>
          Yes. You can ask Inquiry Bazaar to deactivate or delete your account
          at any time. Some information may be kept for legal or compliance
          reasons, as the law requires.
        </p>
      )
    },
    {
      question: "Is Inquiry Bazaar available across India?",
      answer: (
        <p>
          Yes. Inquiry Bazaar works across India. Businesses from any city or
          state can join, list their products and connect with buyers anywhere
          in the country.
        </p>
      )
    }
  ];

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

          {faqs.map((faq, index) => (
            <div key={index}>
              <h2 className="font-semibold text-gray-800">
                {index + 1}. {faq.question}
              </h2>
              <div className="text-gray-600 mt-1">
                {faq.answer}
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}