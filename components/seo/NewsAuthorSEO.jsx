import Head from "next/head";

const NewsAuthorSEO = ({ authorName, authorBio, authorImage, authorUrl }) => {
  const siteName = "Admission Wala";
  const defaultImage = "https://www.admissionwala.com/default-author.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{authorName} - News Author at Admission Wala</title>
      <meta name="description" content={`${authorBio}`} />
      <meta name="keywords" content="news author, education writer, college updates, career guidance, admission news" />
      <meta name="author" content={authorName} />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content={`${authorName} - News Author at Admission Wala`} />
      <meta property="og:description" content={authorBio} />
      <meta property="og:image" content={authorImage || defaultImage} />
      <meta property="og:url" content={authorUrl} />
      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content={siteName} />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${authorName} - News Author`} />
      <meta name="twitter:description" content={authorBio} />
      <meta name="twitter:image" content={authorImage || defaultImage} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={authorUrl} />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": authorName,
          "url": authorUrl,
          "image": authorImage || defaultImage,
          "jobTitle": "News Author",
          "worksFor": {
            "@type": "Organization",
            "name": siteName,
            "url": "https://www.admissionwala.com",
          },
          "description": authorBio,
        })}
      </script>
    </Head>
  );
};

export default NewsAuthorSEO;
