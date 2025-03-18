import Head from "next/head";

const ReviewsSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Student Reviews & Testimonials | Admission Wala";
  const pageDescription =
    "Read authentic reviews and testimonials from students and parents about Admission Wala's expert counseling services. See how we have helped students secure their dream admissions!";
  const pageURL = "https://www.admissionwala.com/reviews";
  const pageImage = "https://www.admissionwala.com/images/reviews-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="admission wala reviews, student testimonials, education consultancy feedback, admission counseling reviews" />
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

      {/* ✅ Structured Data (Schema Markup for Google Rich Results) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Review",
          "itemReviewed": {
            "@type": "Organization",
            "name": siteName,
            "url": "https://www.admissionwala.com"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "4.8",
            "bestRating": "5"
          },
          "author": {
            "@type": "Person",
            "name": "Student"
          },
          "reviewBody": "Admission Wala provided excellent guidance and support throughout my college admission process. Highly recommended!",
          "datePublished": "2024-03-17"
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "Reviews", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default ReviewsSEO;
