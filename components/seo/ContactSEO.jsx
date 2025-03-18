import Head from "next/head";

const ContactSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "Contact Us | Admission Wala";
  const pageDescription =
    "Get in touch with Admission Wala for college counseling, course details, admission guidance, and expert consultation. Contact us today!";
  const pageURL = "https://www.admissionwala.com/contact";
  const pageImage = "https://www.admissionwala.com/images/contact-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="contact Admission Wala, college admission help, education consultation, admission guidance, support" />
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

      {/* ✅ Structured Data (Schema Markup for Google) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": siteName,
          "description": "Admission Wala provides expert guidance for college admissions, courses, and career counseling.",
          "url": pageURL,
          "image": pageImage,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Education Street",
            "addressLocality": "New Delhi",
            "addressCountry": "IN"
          },
          "telephone": "+91 9876543210",
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91 9876543210",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": ["English", "Hindi"]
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
            { "@type": "ListItem", "position": 2, "name": "Contact", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default ContactSEO;
