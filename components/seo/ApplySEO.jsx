import Head from "next/head";

const ApplySEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Apply for College Admissions | Admission Wala";
  const pageDescription =
    "Apply for top colleges and universities in India with Admission Wala. Get expert guidance on the application process, eligibility criteria, and scholarship opportunities.";
  const pageURL = "https://www.admissionwala.com/apply";
  const pageImage = "https://www.admissionwala.com/images/apply-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="apply for colleges, admission form, university application, online admission, scholarships, eligibility criteria" />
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

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalProgram",
          "name": "College Admissions",
          "provider": {
            "@type": "EducationalOrganization",
            "name": siteName,
            "url": "https://www.admissionwala.com"
          },
          "applicationStartDate": "2025-04-01",
          "applicationDeadline": "2025-07-31",
          "educationalProgramMode": "online",
          "offers": {
            "@type": "Offer",
            "url": pageURL,
            "price": "0",
            "priceCurrency": "INR",
            "availability": "InStock",
            "validFrom": "2025-04-01"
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
            { "@type": "ListItem", "position": 2, "name": "Apply", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default ApplySEO;
