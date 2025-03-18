import Head from "next/head";

const NewsSEO = () => {
  const siteName = "Admission Wala";
  const title = "Latest Education News & Updates | Admission Wala";
  const description =
    "Stay updated with the latest education news, admission updates, university notifications, and career guidance. Get real-time updates on college admissions, exams, and scholarships.";
  const url = "https://www.admissionwala.com/news/latest-education-news";
  const image = "https://www.admissionwala.com/default-news.jpg";
  const authorName = "John Doe"; // Change this to the actual author
  const authorProfile = "https://www.admissionwala.com/authors/john-doe"; // Link to author's profile
  const publishedDate = "2025-03-17T08:00:00+00:00";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="education news, admission updates, university news, scholarships, college admissions, exam alerts" />
      <meta name="author" content={authorName} />
      <meta name="robots" content="index, follow" />

      {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="article" />
      <meta property="og:site_name" content={siteName} />
      <meta property="article:author" content={authorProfile} />
      <meta property="article:published_time" content={publishedDate} />

      {/* ✅ Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* ✅ Canonical URL */}
      <link rel="canonical" href={url} />

      {/* ✅ Structured Data (NewsArticle Schema) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          "headline": title,
          "description": description,
          "image": image,
          "datePublished": publishedDate,
          "author": {
            "@type": "Person",
            "name": authorName,
            "url": authorProfile,
          },
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.admissionwala.com/logo.png",
            },
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url,
          },
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "News", "item": "https://www.admissionwala.com/news" },
            { "@type": "ListItem", "position": 3, "name": "Latest Education News", "item": url },
          ],
        })}
      </script>
    </Head>
  );
};

export default NewsSEO;
