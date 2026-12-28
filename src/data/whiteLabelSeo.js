// Text for the /white-label page that is also used in its search metadata.
// Kept in one place so the page, the meta tags and the structured data always match.
// Plain JavaScript (no JSX): the build script in vite.config.js imports this file too.

export const WHITE_LABEL_URL = "https://ismailali.dev/white-label";

export const WHITE_LABEL_TITLE = "White-Label WordPress Developer for Agencies | Ismail Ali";

export const WHITE_LABEL_DESCRIPTION =
  "Hire a white-label WordPress developer for Elementor and WooCommerce builds, speed fixes and Shopify edits, delivered under your agency's brand. Start small.";

export const WHITE_LABEL_FAQ = [
  {
    q: "How do I pay?",
    a: "New agencies pay 50% upfront and 50% on delivery. After that, monthly hours are paid at the start of each month. Pay by Wise, PayPal or bank transfer, whichever suits you.",
  },
  {
    q: "Are revisions included?",
    a: "Yes. A fixed price usually includes 2 rounds of revisions on the agreed scope. For bigger projects, we agree the number in the quote.",
  },
  {
    q: "How do you get access to the site?",
    a: "Create a separate login for me with only the access the task needs. I never ask for your main account password, and you can remove my access when the work is done.",
  },
  {
    q: "What if something breaks?",
    a: "I take a full backup before making any changes, and I test on a staging site first, so your client's live site isn't touched until you approve.",
  },
  {
    q: "When are you available?",
    a: "I'm based in India (IST, UTC+5:30) and currently work on agency projects in the evenings and at weekends (IST), which overlaps with UK mornings and Australian afternoons. I'm also open to a full-time role with the right agency.",
  },
];

// Structured data (schema.org JSON-LD) for search engines and AI search
export const whiteLabelSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${WHITE_LABEL_URL}#webpage`,
      url: WHITE_LABEL_URL,
      name: WHITE_LABEL_TITLE,
      description: WHITE_LABEL_DESCRIPTION,
      inLanguage: "en",
      about: { "@id": `${WHITE_LABEL_URL}#service` },
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://ismailali.dev/#website",
        url: "https://ismailali.dev/",
        name: "Ismail Ali",
      },
    },
    {
      "@type": "Service",
      "@id": `${WHITE_LABEL_URL}#service`,
      name: "White-label WordPress development for agencies",
      serviceType: "White-label web development",
      url: WHITE_LABEL_URL,
      description:
        "Speed fixes, Elementor and WooCommerce builds, landing pages, Shopify edits and Duda sites, built for digital agencies and delivered under the agency's brand.",
      provider: {
        "@type": "Person",
        "@id": "https://ismailali.dev/#person",
        name: "Ismail Ali",
        url: "https://ismailali.dev/",
        jobTitle: "Web Developer",
        sameAs: ["https://github.com/Ismail-webdev", "https://linkedin.com/in/ismailali082"],
      },
      areaServed: "Worldwide",
      audience: { "@type": "BusinessAudience", audienceType: "Digital agencies" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ways to work together",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Speed fix",
              description:
                "A faster mobile site, with a before-and-after report you can send to your client.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Page build",
              description:
                "Your design turned into an Elementor page, responsive on desktop, tablet and mobile.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Monthly hours",
              description:
                "A fixed block of hours each month, such as 10 hours, for edits and fixes across your client sites.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${WHITE_LABEL_URL}#faq`,
      mainEntity: WHITE_LABEL_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};
