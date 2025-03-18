import Head from "next/head";

const ExamSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Top Entrance Exams in India | Eligibility, Syllabus & Dates";
  const pageDescription =
    "Find details about the top entrance exams in India, including eligibility criteria, syllabus, important dates, and application process for engineering, medical, management, and other courses.";
  const pageURL = "https://www.admissionwala.com/exams";
  const pageImage = "https://www.admissionwala.com/images/exam-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="entrance exams in India, NEET, JEE, CAT, UPSC, government exams, eligibility, syllabus, admission tests" />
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

      {/* ✅ Exam Schema Markup (Google Structured Data) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOccupationalCredential",
          "name": pageTitle,
          "description": pageDescription,
          "provider": {
            "@type": "EducationalOrganization",
            "name": siteName,
            "url": "https://www.admissionwala.com"
          },
          "credentialCategory": "Entrance Exam",
          "educationalProgramMode": "Offline & Online",
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "Exams", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default ExamSEO;
