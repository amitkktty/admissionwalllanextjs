import Head from "next/head";

const BlogSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Latest Education Blogs & Career Guidance | Admission Wala";
  const pageDescription =
    "Explore expert education blogs, career guidance, exam tips, and university insights. Stay updated with the latest trends in higher education and admissions.";
  const pageURL = "https://www.admissionwala.com/blogs";
  const pageImage = "https://www.admissionwala.com/images/blog-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="education blogs, career guidance, university insights, admission tips, exam preparation, study abroad, higher education news" />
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

      {/* ✅ Structured Data (Blog Schema) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": pageTitle,
          "url": pageURL,
          "description": pageDescription,
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.admissionwala.com/logo.png"
            }
          },
          "blogPost": {
            "@type": "BlogPosting",
            "headline": pageTitle,
            "image": pageImage,
            "url": pageURL,
            "datePublished": "2025-03-17",
            "dateModified": "2025-03-17",
            "author": {
              "@type": "Organization",
              "name": siteName
            }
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
            { "@type": "ListItem", "position": 2, "name": "Blogs", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default BlogSEO;
