import Head from "next/head";

const CareerOptionsSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Career Options After Course Completion | Admission Wala";
  const pageDescription =
    "Explore the best career opportunities after completing your course. Find job roles, industry demand, salary insights, and growth prospects.";
  const pageURL = "https://www.admissionwala.com/career-after-course";
  const pageImage = "https://www.admissionwala.com/images/career-options.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="career after course, job opportunities, courses with best career scope, high-paying jobs, career growth, employment opportunities, future career trends" />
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

      {/* ✅ Structured Data (Career Page Schema) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": pageTitle,
          "url": pageURL,
          "description": pageDescription,
          "image": pageImage,
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.admissionwala.com/logo.png"
            }
          },
          "mainEntity": {
            "@type": "EducationalOccupationalProgram",
            "name": "Career Options After Course Completion",
            "educationalProgramMode": "Online, On-campus",
            "occupationalCategory": ["Technology", "Healthcare", "Finance", "Engineering", "Marketing"],
            "provider": {
              "@type": "EducationalOrganization",
              "name": siteName,
              "url": "https://www.admissionwala.com"
            }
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
            { "@type": "ListItem", "position": 2, "name": "Career After Course", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default CareerOptionsSEO;
