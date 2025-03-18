import Head from "next/head";

const NewsListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Latest Education News & Updates - Admission Wala</title>
      <meta
        name="description"
        content="Stay updated with the latest education news, university announcements, exam updates, and career insights. Get accurate and timely news from Admission Wala."
      />
      <meta
        name="keywords"
        content="education news, latest education updates, university news, exam news, career updates, Admission Wala news"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content="Latest Education News & Updates - Admission Wala" />
      <meta
        property="og:description"
        content="Stay updated with the latest education news, university announcements, exam updates, and career insights."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/news-listing.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/news"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Latest Education News & Updates - Admission Wala" />
      <meta
        name="twitter:description"
        content="Stay updated with the latest education news, university announcements, exam updates, and career insights."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/news-listing.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/news" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Latest Education News & Updates",
          "url": "https://www.admissionwala.com/news",
          "description":
            "Stay updated with the latest education news, university announcements, exam updates, and career insights from Admission Wala.",
          "image": "https://www.admissionwala.com/news-listing.jpg",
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

export default NewsListingSEO;
