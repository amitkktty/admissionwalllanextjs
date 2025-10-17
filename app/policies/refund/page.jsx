import Link from "next/link";
export async function generateMetadata() {
    const frontend_url =
      process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
    const default_img = `${frontend_url}/meta_img/default.webp`;
    const url = `${frontend_url}/refund-policy`;
  
    const title = "Refund Policy | AdmissionWala";
    const description =
      "Understand the refund policy of AdmissionWala. Learn about eligibility, process, and timelines for cancellations and refunds related to our services.";
  
    // JSON-LD: WebPage for Refund Policy
    const jsonLdRefundPolicy = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Refund Policy",
      url: url,
      description: description,
      isPartOf: {
        "@type": "WebSite",
        name: "AdmissionWala",
        url: frontend_url,
      },
      mainEntity: {
        "@type": "Organization",
        name: "AdmissionWala",
        url: frontend_url,
        logo: {
          "@type": "ImageObject",
          url: `${frontend_url}/logo.png`,
        },
      },
    };
  
    // JSON-LD: Breadcrumb
    const jsonLdBreadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: frontend_url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Refund Policy",
          item: url,
        },
      ],
    };
  
    return {
      title,
      description,
      keywords: [
        "AdmissionWala refund policy",
        "cancellation policy",
        "refund eligibility",
        "admission service refund",
        "student refund policy",
        "how to request refund AdmissionWala",
      ],
      alternates: {
        canonical: url,
      },
      openGraph: {
        title,
        description,
        url,
        siteName: "AdmissionWala",
        images: [
          {
            url: default_img,
            width: 1200,
            height: 630,
            alt: "Refund Policy - AdmissionWala",
          },
        ],
        locale: "en_US",
        type: "website",
      },
      twitter: {
        card: default_img,
        title,
        description,
        images: [default_img],
        site: "@admissionwala",
      },
      other: {
        "ld-json-refund-policy": JSON.stringify(jsonLdRefundPolicy),
        "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
      },
    };
  }
  
const page = () => {
  return (
    <>
      <div className="bg-[var(--active-color)] h-[170px]">
        <div className="both-side-padding !container mx-auto">
          <img
            loading="lazy"
            className="float-end size-[250px] hidden md:block mt-[20px]"
            src="/Others/policy.png"
            alt="refund"
          />
          <h1 className="text-2xl mt-[125px] font-bold text-white">
            Refund Policy
          </h1>
        </div>
      </div>

      <div className="both-side-padding overflow-y-visible !container mx-auto">
        <img
          loading="lazy"
          className="float-end size-[250px] hidden md:block opacity-0 -mt-[150px]"
          src="/Others/policy.png"
          alt="refund"
        />
        <div className="bg-white py-3 md:px-3 px-2 rounded-md mb-5 text-sm text-[var(--muted-color)]">
          <p>
            At Admission Wala, we are committed to providing reliable and
            professional college counseling and admission support services.
            However, as our services involve personalized consultation and
            guidance, certain refund limitations apply. Please read the policy
            below carefully.
          </p>

          <h2 className="text-lg font-semibold text-black mt-5">
            ELIGIBILITY FOR REFUNDS
          </h2>
          <p>
            Refunds will only be considered under the following conditions:
          </p>
          <ul className="list-disc ml-6">
            <li>
              Duplicate payment was made due to a technical error or system glitch.
            </li>
            <li>
              The counseling session was not delivered and the delay was caused
              by our team, without any resolution or rescheduling offered.
            </li>
            <li>
              A service was booked and canceled **within 24 hours**, and no
              session or documentation was initiated.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-black mt-5">
            NON-REFUNDABLE CASES
          </h2>
          <p>
            Please note that refunds will not be issued in the following
            scenarios:
          </p>
          <ul className="list-disc ml-6">
            <li>
              You attended the counseling session or received any consultation
              advice/material.
            </li>
            <li>
              You canceled the service after work (e.g. college shortlisting,
              form filling, documentation) has already started.
            </li>
            <li>
              You were not satisfied with the outcome (e.g. college admission)
              after services were delivered in good faith and as per process.
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-black mt-5">
            HOW TO REQUEST A REFUND
          </h2>
          <p>
            To request a refund, please send an email with your full name,
            contact number, payment details, and reason for the refund to:
          </p>
          <p className="mt-2">
            <Link
              href="mailto:support@admissionwala.com"
              className="text-[var(--active-color)] underline hover:font-semibold"
            >
              support@admissionwala.com
            </Link>
          </p>

          <h2 className="text-lg font-semibold text-black mt-5">
            REFUND PROCESSING
          </h2>
          <p>
            All valid refund requests will be reviewed within 3–5 business days.
            If approved, the refund will be processed within 7–10 working days
            to the original payment method.
          </p>

          <h2 className="text-lg font-semibold text-black mt-5">
            CHANGES TO THIS POLICY
          </h2>
          <p>
            Admission Wala reserves the right to update or modify this Refund
            Policy at any time. All changes will be posted on this page with a
            revised date. We encourage you to review this page regularly.
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
