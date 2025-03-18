import Head from "next/head";

const StudyAbroadSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Study Abroad - Top Destinations for Higher Education</title>
      <meta
        name="description"
        content="Explore the best countries for studying abroad, including the USA, UK, Canada, Australia, and Germany. Get expert guidance on universities, courses, and admission processes."
      />
      <meta
        name="keywords"
        content="study abroad, international education, study in USA, study in Canada, study in UK, best universities, overseas education, student visa, scholarships"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Study Abroad - Top Destinations for Higher Education"
      />
      <meta
        property="og:description"
        content="Explore the best countries for studying abroad, including the USA, UK, Canada, Australia, and Germany. Get expert guidance on universities, courses, and admission processes."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/study-abroad.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/study-abroad"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Study Abroad - Top Destinations for Higher Education"
      />
      <meta
        name="twitter:description"
        content="Explore the best countries for studying abroad, including the USA, UK, Canada, Australia, and Germany. Get expert guidance on universities, courses, and admission processes."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/study-abroad.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/study-abroad" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Study Abroad",
          "url": "https://www.admissionwala.com/study-abroad",
          "description":
            "Explore the best countries for studying abroad, including the USA, UK, Canada, Australia, and Germany. Get expert guidance on universities, courses, and admission processes.",
          "image": "https://www.admissionwala.com/study-abroad.jpg",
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

export default StudyAbroadSEO;
