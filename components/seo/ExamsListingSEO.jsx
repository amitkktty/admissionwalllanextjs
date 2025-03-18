import Head from "next/head";

const ExamsListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Upcoming Entrance Exams & Eligibility - Admission Wala</title>
      <meta
        name="description"
        content="Find details about upcoming entrance exams, eligibility criteria, exam dates, and preparation tips at Admission Wala."
      />
      <meta
        name="keywords"
        content="entrance exams, competitive exams, exam dates, eligibility, engineering exams, medical exams, government exams"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Upcoming Entrance Exams & Eligibility - Admission Wala"
      />
      <meta
        property="og:description"
        content="Find details about upcoming entrance exams, eligibility criteria, exam dates, and preparation tips at Admission Wala."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/default-exam.jpg"
      />
      <meta property="og:url" content="https://www.admissionwala.com/exams" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Upcoming Entrance Exams & Eligibility - Admission Wala"
      />
      <meta
        name="twitter:description"
        content="Find details about upcoming entrance exams, eligibility criteria, exam dates, and preparation tips at Admission Wala."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/default-exam.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/exams" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Entrance Exams",
          "url": "https://www.admissionwala.com/exams",
          "description":
            "Find details about upcoming entrance exams, eligibility criteria, exam dates, and preparation tips at Admission Wala.",
          "image": "https://www.admissionwala.com/default-exam.jpg",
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

export default ExamsListingSEO;
