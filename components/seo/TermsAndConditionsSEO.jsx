import Head from "next/head";

const TermsAndConditionsSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Terms and Conditions - Admission Wala</title>
      <meta
        name="description"
        content="Read the terms and conditions of Admission Wala to understand the rules, guidelines, and policies for using our platform."
      />
      <meta
        name="keywords"
        content="terms and conditions, terms of service, usage policy, legal agreements, Admission Wala"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content="Terms and Conditions - Admission Wala" />
      <meta
        property="og:description"
        content="Read the terms and conditions of Admission Wala to understand the rules, guidelines, and policies for using our platform."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/terms-and-conditions.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/terms-and-conditions"
      />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Terms and Conditions - Admission Wala" />
      <meta
        name="twitter:description"
        content="Read the terms and conditions of Admission Wala to understand the rules, guidelines, and policies for using our platform."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/terms-and-conditions.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/terms-and-conditions" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Terms and Conditions",
          "url": "https://www.admissionwala.com/terms-and-conditions",
          "description":
            "Read the terms and conditions of Admission Wala to understand the rules, guidelines, and policies for using our platform.",
          "image": "https://www.admissionwala.com/terms-and-conditions.jpg",
          "publisher": {
            "@type": "Organization",
            "name": "Admission Wala",
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.admissionwala.com/logo.png"
            }
          }
        })}
      </script>
    </Head>
  );
};

export default TermsAndConditionsSEO;
