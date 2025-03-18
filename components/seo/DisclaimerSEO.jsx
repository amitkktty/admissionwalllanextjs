import Head from "next/head";

const DisclaimerSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Disclaimer - Admission Wala</title>
      <meta
        name="description"
        content="Read the disclaimer of Admission Wala to understand the limitations of liability, accuracy of information, and third-party affiliations."
      />
      <meta
        name="keywords"
        content="disclaimer, liability disclaimer, accuracy of information, legal notice, Admission Wala"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content="Disclaimer - Admission Wala" />
      <meta
        property="og:description"
        content="Read the disclaimer of Admission Wala to understand the limitations of liability, accuracy of information, and third-party affiliations."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/disclaimer.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/disclaimer"
      />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Disclaimer - Admission Wala" />
      <meta
        name="twitter:description"
        content="Read the disclaimer of Admission Wala to understand the limitations of liability, accuracy of information, and third-party affiliations."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/disclaimer.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/disclaimer" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Disclaimer",
          "url": "https://www.admissionwala.com/disclaimer",
          "description":
            "Read the disclaimer of Admission Wala to understand the limitations of liability, accuracy of information, and third-party affiliations.",
          "image": "https://www.admissionwala.com/disclaimer.jpg",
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

export default DisclaimerSEO;
