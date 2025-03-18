import Head from "next/head";

const FaqSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Frequently Asked Questions (FAQs) | Admission Wala";
  const pageDescription =
    "Find answers to commonly asked questions about college admissions, entrance exams, scholarships, counseling, and more.";
  const pageURL = "https://www.admissionwala.com/faq";
  const pageImage = "https://www.admissionwala.com/images/faq-banner.jpg";

  // ✅ Define FAQ Data for Schema Markup
  const faqData = [
    {
      question: "What is the admission process for Indian colleges?",
      answer: "The admission process varies by college and course. Generally, it includes eligibility verification, entrance exams, counseling, and document verification.",
    },
    {
      question: "What entrance exams are required for engineering?",
      answer: "Top engineering entrance exams include JEE Main, JEE Advanced, BITSAT, and state-level exams like MHT CET, WBJEE, and KCET.",
    },
    {
      question: "Are scholarships available for students?",
      answer: "Yes, scholarships are available based on merit, financial need, or special categories such as sports or minority status.",
    },
    {
      question: "How can I apply for college counseling services?",
      answer: "You can apply for counseling services via our website by filling out the application form or contacting our support team.",
    },
  ];

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="college admissions FAQs, entrance exam questions, scholarship FAQs, admission counseling, education queries" />
      <meta name="author" content={siteName} />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:url" content={pageURL} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={pageURL} />

      {/* ✅ FAQ Schema Markup (Google Structured Data) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqData.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer,
            },
          })),
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "FAQs", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default FaqSEO;
