import Head from "next/head";

const CountriesListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Study Abroad - Explore Top Countries for Higher Education</title>
      <meta
        name="description"
        content="Discover the best countries for higher education, including the USA, UK, Canada, Australia, and more. Get details on top universities, courses, and admission process."
      />
      <meta
        name="keywords"
        content="study abroad, best countries for education, top universities, higher education, admission process, international students"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Study Abroad - Explore Top Countries for Higher Education"
      />
      <meta
        property="og:description"
        content="Discover the best countries for higher education, including the USA, UK, Canada, Australia, and more. Get details on top universities, courses, and admission process."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/default-countries.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/countries"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Study Abroad - Explore Top Countries for Higher Education"
      />
      <meta
        name="twitter:description"
        content="Discover the best countries for higher education, including the USA, UK, Canada, Australia, and more. Get details on top universities, courses, and admission process."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/default-countries.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/countries" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Study Abroad",
          "url": "https://www.admissionwala.com/countries",
          "description":
            "Discover the best countries for higher education, including the USA, UK, Canada, Australia, and more. Get details on top universities, courses, and admission process.",
          "image": "https://www.admissionwala.com/default-countries.jpg",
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

export default CountriesListingSEO;
