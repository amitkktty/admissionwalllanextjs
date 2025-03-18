import Head from "next/head";

const UniversitySEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Top Universities in India | Admission Wala";
  const pageDescription =
    "Explore the best universities in India, their rankings, courses, fees, admission process, and eligibility criteria. Find top government and private universities.";
  const pageURL = "https://www.admissionwala.com/universities";
  const pageImage = "https://www.admissionwala.com/images/universities.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="top universities in India, best colleges, university rankings, admission process, private universities, government universities, courses, fees, eligibility" />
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

      {/* ✅ Structured Data (University Schema) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Top Universities in India",
          "url": pageURL,
          "description": pageDescription,
          "image": pageImage,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "India",
            "addressCountry": "IN"
          },
          "sameAs": [
            "https://www.facebook.com/admissionwala",
            "https://twitter.com/admissionwala",
            "https://www.instagram.com/admissionwala"
          ]
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "Universities", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default UniversitySEO;
