import Head from "next/head";

const CoursesListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Explore Top Courses & Career Opportunities - Admission Wala</title>
      <meta
        name="description"
        content="Find the best courses across various fields, including Engineering, Medical, Management, and more. Get details on eligibility, duration, and career opportunities."
      />
      <meta
        name="keywords"
        content="courses, degree programs, career opportunities, engineering courses, medical courses, management courses, best courses after 12th"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Explore Top Courses & Career Opportunities - Admission Wala"
      />
      <meta
        property="og:description"
        content="Find the best courses across various fields, including Engineering, Medical, Management, and more. Get details on eligibility, duration, and career opportunities."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/default-courses.jpg"
      />
      <meta
        property="og:url"
        content="https://www.admissionwala.com/courses"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Explore Top Courses & Career Opportunities - Admission Wala"
      />
      <meta
        name="twitter:description"
        content="Find the best courses across various fields, including Engineering, Medical, Management, and more. Get details on eligibility, duration, and career opportunities."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/default-courses.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/courses" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Courses",
          "url": "https://www.admissionwala.com/courses",
          "description":
            "Find the best courses across various fields, including Engineering, Medical, Management, and more. Get details on eligibility, duration, and career opportunities.",
          "image": "https://www.admissionwala.com/default-courses.jpg",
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

export default CoursesListingSEO;
