import Head from "next/head";

const IndexSeo = () => {
  return (
    <Head>
      {/* Essential Meta Tags */}
      <title>Best College Counseling & Admission Guidance | Admission Wala</title>
      <meta
        name="description"
        content="Get expert college counseling and admission guidance. Explore top universities, courses, exams, and scholarships with Admission Wala."
      />
      <meta name="keywords" content="college admission, career counseling, universities, courses, exams, scholarships" />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph (Facebook, LinkedIn) */}
      <meta property="og:title" content="Best College Counseling & Admission Guidance | Admission Wala" />
      <meta property="og:description" content="Expert guidance for college admissions. Find the best universities and career opportunities." />
      <meta property="og:image" content="https://www.admissionwala.com/og-image.jpg" />
      <meta property="og:url" content="https://www.admissionwala.com" />
      <meta property="og:type" content="website" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Best College Counseling & Admission Guidance | Admission Wala" />
      <meta name="twitter:description" content="Find the best colleges, courses, and career guidance with Admission Wala." />
      <meta name="twitter:image" content="https://www.admissionwala.com/twitter-image.jpg" />

      {/* Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com" />

      {/* Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": "Admission Wala",
          "url": "https://www.admissionwala.com",
          "logo": "https://www.admissionwala.com/logo.png",
          "sameAs": [
            "https://www.facebook.com/admissionwala",
            "https://twitter.com/admissionwala",
            "https://www.linkedin.com/company/admissionwala"
          ],
          "description": "Admission Wala provides expert college counseling and admission guidance for students looking to find the best universities and courses.",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91 9876543210",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": "English"
          }
        })}
      </script>
    </Head>
  );
};

export default IndexSeo;
