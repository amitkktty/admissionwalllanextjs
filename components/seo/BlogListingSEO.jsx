import Head from "next/head";

const BlogListingSEO = () => {
  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>Latest Education Blogs & Updates - Admission Wala</title>
      <meta
        name="description"
        content="Explore the latest education blogs, college admission tips, career advice, and exam strategies at Admission Wala."
      />
      <meta
        name="keywords"
        content="education blogs, career guidance, college admissions, exam tips, scholarships, study abroad"
      />
      <meta name="author" content="Admission Wala" />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta
        property="og:title"
        content="Latest Education Blogs & Updates - Admission Wala"
      />
      <meta
        property="og:description"
        content="Explore the latest education blogs, college admission tips, career advice, and exam strategies at Admission Wala."
      />
      <meta
        property="og:image"
        content="https://www.admissionwala.com/default-blog.jpg"
      />
      <meta property="og:url" content="https://www.admissionwala.com/blogs" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Admission Wala" />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Latest Education Blogs & Updates - Admission Wala"
      />
      <meta
        name="twitter:description"
        content="Explore the latest education blogs, college admission tips, career advice, and exam strategies at Admission Wala."
      />
      <meta
        name="twitter:image"
        content="https://www.admissionwala.com/default-blog.jpg"
      />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href="https://www.admissionwala.com/blogs" />

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Admission Wala Blog",
          "url": "https://www.admissionwala.com/blogs",
          "description":
            "Explore the latest education blogs, college admission tips, career advice, and exam strategies at Admission Wala.",
          "image": "https://www.admissionwala.com/default-blog.jpg",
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

export default BlogListingSEO;