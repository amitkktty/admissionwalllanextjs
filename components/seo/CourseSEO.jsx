import Head from "next/head";

const CourseSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Top Courses in India | Find the Best Programs & Career Options";
  const pageDescription =
    "Discover top courses in India across various fields like Engineering, Medical, Management, and more. Find admission details, eligibility, fees, and career opportunities.";
  const pageURL = "https://www.admissionwala.com/courses";
  const pageImage = "https://www.admissionwala.com/images/course-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="top courses in India, best career programs, professional courses, degree programs, admission guide, scholarships" />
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

      {/* ✅ Course Schema Markup (Google Structured Data) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          "name": pageTitle,
          "description": pageDescription,
          "provider": {
            "@type": "EducationalOrganization",
            "name": siteName,
            "url": "https://www.admissionwala.com"
          }
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "Courses", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default CourseSEO;
