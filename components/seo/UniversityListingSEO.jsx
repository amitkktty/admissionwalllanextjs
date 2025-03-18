import Head from "next/head";

const UniversityListingSEO = ({ title, description, image }) => {
  // ✅ Default Values if Not Provided
  const defaultTitle = title || "Top Universities - Find Best Colleges & Institutions";
  const defaultDescription =
    description ||
    "Explore the top universities worldwide. Find details about rankings, courses, admission process, fees, and scholarships.";
  const defaultImage = image || "https://www.admissionwala.com/default-university-listing.jpg";
  const pageUrl = "https://www.admissionwala.com/universities";

  return (
    <Head>
      {/* ✅ Essential SEO */}
      <title>{defaultTitle}</title>
      <meta name="description" content={defaultDescription} />
      <meta name="keywords" content="top universities, best colleges, university rankings, admission process, scholarships" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags */}
      <meta property="og:title" content={defaultTitle} />
      <meta property="og:description" content={defaultDescription} />
      <meta property="og:image" content={defaultImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />

      {/* ✅ Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={defaultTitle} />
      <meta name="twitter:description" content={defaultDescription} />
      <meta name="twitter:image" content={defaultImage} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={pageUrl} />
    </Head>
  );
};

export default UniversityListingSEO;
