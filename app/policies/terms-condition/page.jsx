import Link from "next/link";
export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/terms-and-conditions`;

  const title = "Terms and Conditions | AdmissionWala";
  const description =
    "Read the terms and conditions of using AdmissionWala's services. Learn about user responsibilities, legal agreements, limitations, and more.";

  // JSON-LD: WebPage for Terms and Conditions
  const jsonLdTerms = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms and Conditions",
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
        name: "Terms and Conditions",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "AdmissionWala terms and conditions",
      "terms of service",
      "user agreement",
      "service usage terms",
      "student services legal terms",
      "AdmissionWala user policy",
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
          alt: "Terms and Conditions - AdmissionWala",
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
      "ld-json-terms": JSON.stringify(jsonLdTerms),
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
            className=" float-end size-[250px] hidden  md:block mt-[20px] "
            src="/Others/policy.png"
            alt="policy"
          />
          <h1 className="text-2xl mt-[125px]  font-bold text-white">
            Terms And Conditions
          </h1>
        </div>
      </div>

      <div className="both-side-padding overflow-y-visible !container mx-auto">
        <img
          loading="lazy"
          className=" float-end size-[250px] hidden md:block opacity-0 -mt-[150px]"
          src="/Others/policy.png"
          alt="policy"
        />
        <div className=" bg-white py-3 md:px-3 px-2 rounded-md mb-5 text-sm text-[var(--muted-color)]">
          <p>
            We are Admission Wala, (“Admission Wala,” “we,” “us,” or “our”), a
            company operating in India. We operate the website{" "}
            <Link
              href={"/"}
              className="text-[var(--active-color)] hover:font-semibold underline"
            >
              https://admissionwala.com
            </Link>{" "}
            (the “Website”) through which we provide our services (collectively,
            the “Services,” which include the provision and use of the Website).
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            1. ACCEPTANCE OF TERMS
          </h2>
          <p>
            By accessing or using our Site, you acknowledge that you have read,
            understood, and agreed to be bound by these Terms and Conditions.
            These Terms apply to all visitors, users, and others who access or
            use the Site. If you do not agree with any part of these Terms, you
            should not use our Site.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            2. USE OF THE SITE
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              2.1 Eligibility:
            </span>{" "}
            You must be at least 18 years old to use this Site. By using the
            Site, you represent and warrant that you meet this age requirement.
            If you are below 18, you may only use the Site under the supervision
            of a parent or legal guardian.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              2.2 User Account:
            </span>{" "}
            If you register an account with us, you must ensure that the
            information provided is accurate, complete, and updated. You are
            responsible for maintaining the confidentiality of your account
            credentials and for all activities conducted under your account. If
            you suspect unauthorized use of your account, you must notify us
            immediately.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              2.3 Prohibited Activities:
            </span>{" "}
            You agree not to:
          </p>

          <ul className="ml-6 space-y-1 list-disc">
            <li>Use the Site for any unlawful purpose.</li>
            <li>
              Post or transmit any harmful, threatening, abusive, or offensive
              content.
            </li>
            <li>
              Attempt to gain unauthorized access to the Site’s systems or other
              user accounts.
            </li>
            <li>
              Engage in any activity that could harm, disrupt, or overburden our
              website’s operations.
            </li>
          </ul>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            3. INTELLECTUAL PROPERTY RIGHTS
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              3.1 Ownership:
            </span>{" "}
            All content, including text, graphics, logos, and software, is the
            property of Admission Wala or its licensors and is protected by
            intellectual property laws.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              3.2 License to Use:
            </span>{" "}
            3.2 License to Use: We grant you a limited, revocable, non-exclusive
            license to access and use the Site for personal, non-commercial
            purposes only.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              3.3 Restrictions:
            </span>{" "}
            You may not reproduce, distribute, modify, or create derivative
            works from any content on the Site without prior written consent.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            4. USER-GENERATED CONTENT
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              4.1 Responsibility:
            </span>{" "}
            If you submit or post content on the Site (such as reviews,
            comments, or feedback), you are solely responsible for ensuring its
            accuracy and legality.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              4.2 License to Us:
            </span>{" "}
            By posting content, you grant us a worldwide, royalty-free,
            perpetual, and non-exclusive license to use, reproduce, modify, and
            distribute your content for any purpose related to our Site.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              4.3 Prohibited Content:
            </span>{" "}
            You agree not to post content that
          </p>

          <ul className="ml-6 space-y-1 list-disc">
            <li>Is defamatory, obscene, or offensive.</li>
            <li>
              Infringes on any third party’s intellectual property rights.
            </li>
            <li>Contains viruses, malicious code, or harmful software.</li>
          </ul>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            5. DIRECTORY LISTINGS AND ACCURACY
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              5.1 College Information:
            </span>{" "}
            Admission Wala provides a directory of colleges, universities, and
            institutions. While we strive for accuracy, we do not guarantee that
            the information is always up-to-date, complete, or error-free.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              5.2 Third-Party Listings:
            </span>{" "}
            5.2 Third-Party Listings: Some listings may contain third-party
            content, links, or advertisements. Admission Wala is not responsible
            for the reliability, quality, or accuracy of third-party content.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            6. PAYMENTS AND REFUNDS
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              6.1 Paid Services:
            </span>{" "}
            Some features on the Site may require payment. The applicable fees
            and payment schedules will be specified at the point of purchase.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              6.2 Refund Policy:
            </span>{" "}
            Payments for services are non-refundable unless explicitly mentioned
            otherwise. If you believe you are entitled to a refund, you must
            contact us within the specified time frame for consideration.
          </p>
          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            7. PRIVACY POLICY
          </h2>
          <p>
            Your use of the Site is also governed by our Privacy Policy, which
            outlines how we collect, use, and protect your personal information.
            You can review our Privacy Policy here:
            https://www.admissionwala.com/privacy-policy.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            8. DISCLAIMERS AND LIMITATION OF LIABILITY
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              8.1 Disclaimers:
            </span>{" "}
            The Site is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis.
            Admission Wala makes no warranties, express or implied, regarding
            the accuracy, reliability, or completeness of the Site’s content or
            services.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              8.2 Limitation of Liability:
            </span>{" "}
            To the maximum extent permitted by law, Admission Wala shall not be
            liable for any direct, indirect, incidental, or consequential
            damages arising from your use of the Site.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            9. INDEMNIFICATION
          </h2>
          <p>
            You agree to indemnify and hold harmless Admission Wala, its
            affiliates, and employees from any claims, liabilities, damages, or
            expenses arising from:
          </p>

          <ul className="ml-6 space-y-1 list-disc">
            <li>Your use of the Site.</li>
            <li>Your violation of these Terms.</li>
            <li>Any content you post on the Site.</li>
          </ul>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            10. MODIFICATIONS TO TERMS
          </h2>
          <p>
            Admission Wala reserves the right to modify these Terms at any time.
            Any changes will be effective immediately upon posting on the Site.
            Continued use of the Site constitutes acceptance of the revised
            Terms.
          </p>
          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            11. GOVERNING LAW
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            the laws of India. Any disputes shall be resolved in the courts of
            Bihar, India.
          </p>
          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            12. TERMINATION OF USE
          </h2>
          <p>
            Admission Wala may suspend or terminate your access to the Site at
            any time for violations of these Terms. Termination may occur
            without prior notice and will prevent further access to the Site.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            13. THIRD-PARTY LINKS AND SERVICES
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              13.1 External Links:
            </span>{" "}
            The Site may contain links to third-party websites. Admission Wala
            does not endorse, control, or assume responsibility for third-party
            content.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              13.2 Third-Party Services:
            </span>{" "}
            If you use third-party services linked through our Site, you do so
            at your own risk and are subject to their respective terms and
            conditions.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            14. ADMISSIONS GUIDANCE AND COUNSELING
          </h2>
          <p>
            Admission Wala provides general admissions guidance. However,
            decisions regarding college admissions are solely at the discretion
            of the respective institutions. Admission Wala does not guarantee
            admission to any college or university.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            15. COMMUNICATION POLICY
          </h2>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              15.1 Electronic Communication:
            </span>{" "}
            By using the Site, you consent to receive emails, newsletters, or
            messages related to admissions and educational content.
          </p>
          <p className='pl-3'>
            <span className="text-sm font-semibold text-black">
              15.2 Opting Out:
            </span>{" "}
            You may unsubscribe from promotional emails at any time by following
            the unsubscribe link in the email.
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            16. FORCE MAJEURE
          </h2>
          <p>
            We shall not be held responsible for any failure or delay in
            performance due to events beyond our control, including but not
            limited to natural disasters, technical failures, or acts of
            government.{" "}
          </p>

          <h2 className=" text-[16px] font-semibold text-black mt-5 ">
            17. CONTACT INFORMATION
          </h2>
          <p>If you have any questions about these Terms, please contact us:</p>
          <p>
          Email: {' '}
          <Link
          href="mailto:support@admissionwala.com"
          className="text-[var(--active-color)] whitespace-nowrap hover:font-semibold underline"
        >
          support@admissionwala.com
        </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
