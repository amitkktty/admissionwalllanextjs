import dynamic from 'next/dynamic';

import Link from 'next/link';

const AboutCounterAndVideoSection = dynamic(() => import('@/components/MajorComponents/AboutCounterAndVideoSection'));
const ExpertSlide = dynamic(() => import('@/components/MajorComponents/ExpertSlide'));
const MajorAccordion = dynamic(() => import('@/components/MajorComponents/MajorAccordion'));
const TrendingCourses = dynamic(() => import('@/components/TrendingCourses'));
const TrendingExams = dynamic(() => import('@/components/TrendingExams'));

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/about`;

  const title = "About Us | AdmissionWala - Your Education Companion";
  const description =
    "Learn about AdmissionWala – India's trusted education platform helping students explore top colleges, universities, and career paths with expert guidance.";

  // JSON-LD: Organization/About
  const jsonLdAbout = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AdmissionWala",
    url: frontend_url,
    logo: `${frontend_url}/logo.png`,
    description: description,
    sameAs: [
      "https://www.facebook.com/admissionwala",
      "https://www.twitter.com/admissionwala",
      "https://www.instagram.com/admissionwala",
      "https://www.linkedin.com/company/admissionwala",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "support@admissionwala.com",
      url: `${frontend_url}/contact`,
    },
    foundingDate: "2022-01-01",
    founder: {
      "@type": "Person",
      name: "AdmissionWala Team",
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
        name: "About Us",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "about AdmissionWala",
      "who is AdmissionWala",
      "education portal India",
      "college comparison site",
      "admission guide",
      "career counselling platform",
      "AdmissionWala team",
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
          alt: "About AdmissionWala - India’s Trusted College Info Site",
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
      "ld-json-organization": JSON.stringify(jsonLdAbout),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const faq = [
  {
    title: "What services does your college counseling website offer?",
    description:
      "Our platform provides a comprehensive range of services to help students navigate their higher education journey. We offer personalized college guidance, entrance exam preparation strategies, admission assistance, career counseling, and scholarship advice. Whether you are looking for the best colleges in India or abroad, understanding eligibility criteria, or need help with application forms, our expert team is here to support you at every step.",
  },
  {
    title: "How can I find the right college for my course?",
    description:
      "We understand that choosing the right college is a crucial decision. Our platform allows students to filter colleges based on their preferred location, course specialization, rankings, accreditation, and entrance exam requirements. We also provide detailed insights into each institution, including faculty, infrastructure, placement records, and student reviews. Additionally, our expert counselors are available for personalized guidance to help you make an informed choice.",
  },
  {
    title: "Do you assist with entrance exam preparation?",
    description:
      "Yes! We provide in-depth information on various entrance exams, including syllabus, eligibility criteria, important dates, and preparation strategies. Our platform also recommends the best books, online courses, coaching institutes, and mock tests to help you prepare effectively. Whether you're appearing for engineering, medical, management, law, or other entrance exams, we ensure you have all the necessary resources at your disposal.",
  },
  {
    title: "Is your counseling service free?",
    description:
      "We offer both free and premium counseling services. Basic features such as browsing colleges, checking entrance exam details, and reading expert articles are completely free. However, for students who need personalized guidance, in-depth career counseling, or end-to-end admission assistance, we provide premium plans that include direct interaction with expert counselors, profile evaluation, and application strategy sessions.",
  },
  {
    title: "How do I apply for a college through your platform?",
    description:
      "Applying to colleges has never been easier! Our platform allows you to search for colleges based on your preferences and directly access their admission portals. We also provide detailed information on application deadlines, required documents, and step-by-step guidance for filling out forms. Additionally, if you need further assistance, our counselors are available to help you complete your applications successfully.",
  },
  {
    title: "Do you provide information on scholarships and financial aid?",
    description:
      "Absolutely! We understand that financing higher education can be challenging, which is why we provide a dedicated section for scholarships and financial aid opportunities. Our platform includes information on merit-based, need-based, and government-funded scholarships, along with their eligibility criteria and application process. We also guide students on applying for student loans and education grants to ensure they can pursue their dream education without financial stress.",
  },
  {
    title: "Can I book a counseling session with an expert?",
    description:
      "Yes, we offer one-on-one counseling sessions with industry experts who can provide personalized guidance based on your academic profile, career aspirations, and financial situation. These sessions cover various aspects, including course selection, college shortlisting, entrance exam strategies, application process, and interview preparation. Our goal is to help students make informed decisions about their future with confidence.",
  },
  {
    title: "Do you offer guidance for international admissions?",
    description:
      "Yes! If you're planning to study abroad, we provide specialized guidance on international college applications, visa procedures, and entrance exams like IELTS, TOEFL, GRE, GMAT, and SAT. We also assist with drafting SOPs (Statements of Purpose), LORs (Letters of Recommendation), and building a strong application profile to increase your chances of admission to top universities worldwide.",
  },
];

const page = () => {
  return (
    <>

      <div className="bg-[var(--college-card-bg-color)] py-5">
        <div className="both-side-padding !container mx-auto flex gap-10 justify-between items-center ">
          <div
            data-aos="fade-right"
            className="text-sm text-[var(--muted-color)] space-y-2"
          >
            <h2 className="text-xl text-black font-bold">About US</h2>
            <p>
              At Admission Wala, we are dedicated to guiding students towards
              their dream colleges and career paths. Our mission is to provide
              comprehensive, personalized counseling services to help students
              make informed decisions about their higher education. With a team
              of experienced counselors and experts from various fields, we
              strive to offer guidance for college selection, exam preparation,
              application processes, and career planning.
            </p>
            <p>
              We understand that every student&apos;s journey is unique, which
              is why we tailor our services to meet individual needs. Whether
              you&apos;re looking for guidance on entrance exams, college
              recommendations, or scholarship opportunities, we&apos;re here to
              assist you every step of the way.
            </p>
            <p>
              Our platform also offers in-depth information on various colleges,
              courses, entrance exams, and more, helping students explore all
              their options before making crucial decisions. We believe that
              with the right information and support, every student can find a
              college that matches their aspirations and future goals.
            </p>
            <p>
              Let us be your trusted partner in shaping your future. Join us
              today and take the first step toward a successful college journey!
            </p>
          </div>
          <img loading="lazy"
            data-aos="fade-left"
            src="/about/hero-r.png"
            className="hidden md:block"
            alt="about-hero"
          />
        </div>
      </div>
      <div className="about-bg-1">
        <div className="both-side-padding  my-5 py-5 !container mx-auto flex flex-row-reverse gap-10 justify-between items-center ">
          <div
            data-aos="fade-right"
            className="text-sm relative text-[var(--muted-color)] space-y-2"
          >
            <p className=" absolute text-[var(--college-card-bg-color)] -top-3 z-[-1]  text-7xl font-bold uppercase">
              mission
            </p>
            <h2 className="text-xl pl-3 pt-1  text-black font-bold uppercase">
              Our Mission
            </h2>
            <p>
              At Admission Wala, our mission is to empower students with the
              knowledge, guidance, and support they need to achieve their
              educational and career aspirations. We are committed to providing
              personalized college counseling services that cater to each
              student&apos;s unique needs and goals.
            </p>
            <p>
              We aim to bridge the gap between students and their dream colleges
              by offering expert advice on college selection, entrance exams,
              application procedures, and scholarships. Our mission is to make
              the journey to higher education smoother, more informed, and less
              stressful for every student.
            </p>
            <p>
              Through a comprehensive approach and a dedicated team, we strive
              to guide students in making well-informed decisions that align
              with their interests, strengths, and long-term career ambitions.
              We believe in unlocking the full potential of each student and
              helping them take the right steps toward a successful academic and
              professional future.
            </p>
          </div>
          <img loading="lazy"
            data-aos="fade-left"
            src="/about/mission.png"
            className="hidden md:block"
            alt="about-mission"
          />
        </div>
      </div>
      <div
        data-aos="fade-up"
        className=" text-center py-5 bg-[var(--college-card-bg-color)]"
      >
        <p className="text-[var(--muted-color)]">
          Join us and get exclusive education updates!{" "}
          <Link
            href={"#newsLetter"}
            className=" text-[var(--active-color)] hover:underline font-semibold"
          >
            Subscribe Now !
          </Link>
        </p>
      </div>
      <div className="about-bg-2">
        <div className="both-side-padding my-5 py-5 !container mx-auto flex gap-10 justify-between items-center ">
          <div
            data-aos="fade-right"
            className="text-sm relative text-[var(--muted-color)] space-y-2"
          >
            <p className=" absolute text-[var(--college-card-bg-color)] -top-3 z-[-1]  text-7xl font-bold uppercase">
              vision
            </p>
            <h2 className="text-xl pl-3 pt-1  text-black font-bold uppercase">
              Our Vision
            </h2>
            <p>
              Our vision at Admission Wala is to be the leading platform for
              college counseling, where students from all backgrounds can access
              the guidance and resources needed to navigate the complex
              educational landscape. We aspire to create a world where every
              student has the opportunity to pursue higher education confidently
              and successfully, regardless of their location or financial
              circumstances.
            </p>
            <p>
              We envision a future where personalized counseling services not
              only help students secure admissions to top universities but also
              prepare them for a fulfilling academic journey and rewarding
              career. By staying at the forefront of educational trends and
              embracing technology, we aim to continually innovate and provide
              our students with the tools to make informed decisions about their
              academic futures.
            </p>
            <p>
              Through our unwavering commitment to excellence and student
              success, we seek to shape a generation of empowered, educated
              individuals who will drive positive change in their communities
              and beyond.
            </p>
          </div>
          <img loading="lazy"
            data-aos="fade-left"
            src="/about/vision.png"
            className="hidden md:block"
            alt="about-vision"
          />
        </div>
      </div>
      <div className="both-side-padding my-5 !container mx-auto">
        <AboutCounterAndVideoSection />
      </div>
      <div className="both-side-padding my-5 !container mx-auto">
        <div className="flex my-5 justify-center  items-center">
          <div className=" relative">
            <h2
              data-aos="fade-up"
              className="text-2xl font-semibold text-center"
            >
              Let&apos;s Meet Our Team
            </h2>
            <p className="tracking-[1.5rem] absolute text-[var(--college-card-bg-color)] -top-5 -left-7 z-[-1]  text-7xl font-bold uppercase">
              Team
            </p>
          </div>
        </div>
        <p
          data-aos="fade-up"
          className="text-sm mb-5 text-center md:w-[80%] mx-auto text-[var(--muted-color)]"
        >
          Meet the passionate team behind our mission! Our experts are dedicated
          to guiding students toward the best academic opportunities with
          personalized counseling and expert insights.
        </p>
        <ExpertSlide  />
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div
            data-aos="fade-right"
            className="w-full order-2 bg-white md:order-none border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingCourses />
          </div>
          <div
            data-aos="fade-left"
            className="w-full order-1 bg-white border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingExams />
          </div>
        </div>
        <div className="my-5">
          <h2 data-aos="fade-right" className="text-lg font-semibold mb-3">
            FAQ&apos;s !
          </h2>
          <MajorAccordion object={faq} />
        </div>
      </div>
    </>
  );
};

export default page;
