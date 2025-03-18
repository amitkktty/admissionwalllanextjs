import Head from "next/head";

const WriteReviewSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Write a Review | Admission Wala";
  const pageDescription =
    "Share your experience with Admission Wala. Write a review and help others make informed decisions about our admission counseling services.";
  const pageURL = "https://www.admissionwala.com/write-review";
  const pageImage = "https://www.admissionwala.com/images/write-review-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="write a review, admission wala reviews, share feedback, student testimonials, education counseling review" />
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

      {/* ✅ Structured Data (Review Submission Schema for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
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
          "potentialAction": {
            "@type": "ReviewAction",
            "target": pageURL,
            "name": "Write a Review"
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
            { "@type": "ListItem", "position": 2, "name": "Reviews", "item": "https://www.admissionwala.com/reviews" },
            { "@type": "ListItem", "position": 3, "name": "Write a Review", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default WriteReviewSEO;
