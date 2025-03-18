import Head from "next/head";

const CollegesListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Top Colleges in India - Explore Best Universities & Institutes</title>
      <meta
        name="description"
        content="Find the best colleges in India for Engineering, Medical, Management, and more. Get details on admission process, rankings, fees, and courses offered."
      />
      <meta
        name="keywords"
        content="top colleges in India, best universities, engineering colleges, medical colleges, management colleges, admission process, college rankings"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Top Colleges in India - Explore Best Universities & Institutes"
      />
      <meta
        property="og:description"
        content="Find the best colleges in India for Engineering, Medical, Management, and more. Get details on admission process, rankings, fees, and courses offered."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/default-colleges.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/colleges"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Top Colleges in India - Explore Best Universities & Institutes"
      />
      <meta
        name="twitter:description"
        content="Find the best colleges in India for Engineering, Medical, Management, and more. Get details on admission process, rankings, fees, and courses offered."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/default-colleges.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/colleges" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Colleges",
          "url": "https://www.admissionwala.com/colleges",
          "description":
            "Find the best colleges in India for Engineering, Medical, Management, and more. Get details on admission process, rankings, fees, and courses offered.",
          "image": "https://www.admissionwala.com/default-colleges.jpg",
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

export default CollegesListingSEO;
