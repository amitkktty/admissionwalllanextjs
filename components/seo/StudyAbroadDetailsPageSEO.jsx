import Head from "next/head";

const StudyAbroadDetailsPageSEO = ({ name, slug, description, image }) => {
  // ✅ Default Values if Not Provided
  const defaultName = name || "Study Abroad";
  const defaultSlug = slug || "study-abroad";
  const defaultDescription =
    description ||
    "Explore top universities, courses, visa requirements, scholarships, and job opportunities for studying abroad.";
  const defaultImage = image || "https://www.admissionwala.com/default-study-abroad.jpg";
  const pageUrl = `https://www.admissionwala.com/study-abroad/${defaultSlug}`;

  return (
    <Head>
      {/* ✅ Essential SEO */}
      <title>Study in {defaultName} - Universities, Visa & Scholarships</title>
      <meta name="description" content={defaultDescription} />
      <meta name="keywords" content={`study in ${defaultName}, universities in ${defaultName}, scholarships, visa`} />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags */}
      <meta property="og:title" content={`Study in ${defaultName} - Universities, Visa & Scholarships`} />
      <meta property="og:description" content={defaultDescription} />
      <meta property="og:image" content={defaultImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />

      {/* ✅ Twitter Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`Study in ${defaultName}`} />
      <meta name="twitter:description" content={defaultDescription} />
      <meta name="twitter:image" content={defaultImage} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={pageUrl} />
    </Head>
  );
};

export default StudyAbroadDetailsPageSEO;
