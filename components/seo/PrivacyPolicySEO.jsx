import Head from "next/head";

const PrivacyPolicySEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Privacy Policy - Admission Wala</title>
      <meta
        name="description"
        content="Read the privacy policy of Admission Wala to understand how we collect, use, and protect your personal information."
      />
      <meta
        name="keywords"
        content="privacy policy, data protection, personal information, user privacy, Admission Wala privacy policy"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content="Privacy Policy - Admission Wala" />
      <meta
        property="og:description"
        content="Read the privacy policy of Admission Wala to understand how we collect, use, and protect your personal information."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/privacy-policy.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/privacy-policy"
      />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Privacy Policy - Admission Wala" />
      <meta
        name="twitter:description"
        content="Read the privacy policy of Admission Wala to understand how we collect, use, and protect your personal information."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/privacy-policy.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/privacy-policy" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Privacy Policy",
          "url": "https://www.admissionwala.com/privacy-policy",
          "description":
            "Read the privacy policy of Admission Wala to understand how we collect, use, and protect your personal information.",
          "image": "https://www.admissionwala.com/privacy-policy.jpg",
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

export default PrivacyPolicySEO;
