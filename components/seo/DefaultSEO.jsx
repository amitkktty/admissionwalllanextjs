import Head from "next/head";

const DefaultSEO = ({
  title = "Admission Wala - Best College Counseling & Admission Guidance",
  description = "Get expert guidance on college admissions, courses, entrance exams, scholarships, and career counseling. Explore top universities and make informed career decisions.",
  url = "https://www.admissionwala.com",
  image = "https://www.admissionwala.com/default-og-image.jpg",
  type = "website",
}) => {
  const siteName = "Admission Wala";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="college admission, courses, exams, career counseling, scholarships, universities, study abroad" />
      <meta name="author" content={siteName} />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (Facebook, LinkedIn) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={url} />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": title,
          "url": url,
          "description": description,
          "image": image,
          "publisher": {
            "@type": "Organization",
            "name": siteName,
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

export default DefaultSEO;
