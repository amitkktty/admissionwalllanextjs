import Head from "next/head";

const CareerSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Career Opportunities | Join Admission Wala";
  const pageDescription =
    "Explore exciting career opportunities at Admission Wala. Join our team of education experts and help students achieve their academic dreams.";
  const pageURL = "https://www.admissionwala.com/career";
  const pageImage = "https://www.admissionwala.com/images/career-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="career opportunities, education jobs, college counseling careers, job openings, admission counselor jobs" />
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
          "@type": "JobPosting",
          "title": "Education Consultant",
          "description": "Join Admission Wala as an Education Consultant and help students achieve their academic goals. Apply now!",
          "hiringOrganization": {
            "@type": "Organization",
            "name": siteName,
            "url": "https://www.admissionwala.com"
          },
          "employmentType": "FULL_TIME",
          "jobLocation": {
            "@type": "Place",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "India",
              "addressCountry": "IN"
            }
          },
          "datePosted": "2025-03-17",
          "validThrough": "2025-06-30",
          "applicantLocationRequirements": {
            "@type": "Country",
            "name": "India"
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
            { "@type": "ListItem", "position": 2, "name": "Career", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default CareerSEO;
