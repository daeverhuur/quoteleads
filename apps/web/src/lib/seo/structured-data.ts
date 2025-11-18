export interface StructuredData {
  "@context": string;
  "@type": string;
  [key: string]: any;
}

export function generateOrganizationSchema(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "QuoteLeads",
    description: "AI-powered lead generation for event rental companies",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://quoteleads.ai",
    logo: `${process.env.NEXT_PUBLIC_APP_URL}/logo.png`,
    sameAs: [
      "https://twitter.com/quoteleads",
      "https://linkedin.com/company/quoteleads",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "support@quoteleads.ai",
    },
  };
}

export function generateProductSchema(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "QuoteLeads",
    description: "AI-powered lead generation and email automation platform",
    applicationCategory: "BusinessApplication",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://quoteleads.ai",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "297",
      priceCurrency: "EUR",
      availability: "InStock",
      name: "Lifetime Deal",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "50",
    },
  };
}

export function generateLocalBusinessSchema(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "QuoteLeads",
    description: "AI-powered lead discovery for event rental companies",
    serviceArea: {
      "@type": "Country",
      name: "Worldwide",
    },
    areaServed: ["US", "EU", "UK"],
    serviceType: "Lead Generation & Email Automation",
  };
}

export function generateFAQSchema(): StructuredData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is QuoteLeads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "QuoteLeads is an AI-powered platform that helps event rental companies discover qualified leads and automate email outreach with an approval-based workflow.",
        },
      },
      {
        "@type": "Question",
        name: "How does the approval queue work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Before any email is sent, our AI generates personalized drafts that you review and approve. This ensures quality and gives you complete control.",
        },
      },
      {
        "@type": "Question",
        name: "Can I integrate with my existing tools?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! QuoteLeads integrates with Rentman for customer data, Gmail/Outlook for email style learning, and supports standard email tracking.",
        },
      },
    ],
  };
}

