import Head from "next/head";

const CollegeSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Top Colleges in India | Admission Wala";
  const pageDescription =
    "Find the best colleges in India, compare rankings, fees, and admission details. Explore top universities and career opportunities.";
  const pageURL = "https://www.admissionwala.com/colleges";
  const pageImage = "https://www.admissionwala.com/images/college-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={1} />
      <meta name="keywords" content="top colleges in India, best universities, college admission, career guidance, entrance exams, scholarships" />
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

      {/* ✅ College Schema Markup (Google Structured Data) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Admission Wala",
          "url": pageURL,
          "description": pageDescription,
          "logo": "https://www.admissionwala.com/logo.png",
          "sameAs": [
            "https://www.facebook.com/AdmissionWala",
            "https://twitter.com/AdmissionWala",
            "https://www.linkedin.com/company/admissionwala"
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
            { "@type": "ListItem", "position": 2, "name": "Colleges", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default CollegeSEO;
