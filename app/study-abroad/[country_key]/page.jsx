import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeCardSlide = dynamic(() => import("@/components/MajorComponents/CollegeCardSlide"));
const MajorAccordion = dynamic(() => import("@/components/MajorComponents/MajorAccordion"));
const MajorTable = dynamic(() => import("@/components/MajorComponents/MajorTable"));
const TrendingCourses = dynamic(() => import("@/components/TrendingCourses"));
const TrendingExams = dynamic(() => import("@/components/TrendingExams"));

// Regular imports for other modules
import { FaLongArrowAltRight } from "react-icons/fa";
import dummyColleges from "@/app/constant";

const mbbsRussiaFacts = {
  heading: "MBBS in Russia: Key Facts",
  description:
    "An overview of important facts about studying MBBS in Russia, including cost, duration, and eligibility.",
  columns: ["Particulars", "Details", "Statistics", "Remarks"],
  rows: [
    {
      particulars: "Course Duration",
      details: "6 Years (Including Internship)",
      statistics: "5+1 Years",
      remarks: "Internship is mandatory",
    },
    {
      particulars: "Average Tuition Fee",
      details: "₹3-5 Lakhs per year",
      statistics: "$4,000-$7,000 per year",
      remarks: "Varies by university",
    },
    {
      particulars: "Recognition",
      details: "WHO, NMC, ECFMG Approved",
      statistics: "Globally Recognized",
      remarks: "Eligible for FMGE & USMLE",
    },
    {
      particulars: "Medium of Instruction",
      details: "English & Russian",
      statistics: "Bilingual in some universities",
      remarks: "Russian language classes included",
    },
    {
      particulars: "Hostel & Living Cost",
      details: "₹10,000-₹15,000 per month",
      statistics: "$150-$250 per month",
      remarks: "Affordable for Indian students",
    },
  ],
};
const mbbsRussiaCost = {
  heading: "Cost of Pursuing MBBS in Russia",
  description:
    "A breakdown of the total fees for MBBS programs at top medical universities in Russia, along with the medium of instruction, course duration, and official university websites.",
  columns: [
    "s. no.",
    "name of the university",
    "total fee (inr)",
    "medium & duration",
    "website",
  ],
  rows: [
    {
      "s. no.": 1,
      "name of the university": "Moscow State Medical University",
      "total fee (inr)": "₹45-50 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.sechenov.ru",
    },
    {
      "s. no.": 2,
      "name of the university": "Kazan Federal University",
      "total fee (inr)": "₹30-35 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://kpfu.ru/eng",
    },
    {
      "s. no.": 3,
      "name of the university": "Crimea Federal University",
      "total fee (inr)": "₹18-22 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://cfuv.ru",
    },
    {
      "s. no.": 4,
      "name of the university": "Orenburg State Medical University",
      "total fee (inr)": "₹20-25 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.orgma.ru",
    },
    {
      "s. no.": 5,
      "name of the university": "Bashkir State Medical University",
      "total fee (inr)": "₹22-26 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://bashgmu.ru",
    },
    {
      "s. no.": 6,
      "name of the university": "People's Friendship University of Russia",
      "total fee (inr)": "₹40-45 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.rudn.ru/en",
    },
    {
      "s. no.": 7,
      "name of the university": "Volgograd State Medical University",
      "total fee (inr)": "₹25-30 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://www.volgmed.ru",
    },
    {
      "s. no.": 8,
      "name of the university": "Saint Petersburg State Medical University",
      "total fee (inr)": "₹35-40 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.spkmu.ru",
    },
    {
      "s. no.": 9,
      "name of the university": "Perm State Medical University",
      "total fee (inr)": "₹20-24 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://www.psma.ru",
    },
    {
      "s. no.": 10,
      "name of the university": "Ulyanovsk State Medical University",
      "total fee (inr)": "₹18-22 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://ulsu.ru",
    },
    {
      "s. no.": 11,
      "name of the university": "Altai State Medical University",
      "total fee (inr)": "₹17-21 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://asmu.ru",
    },
    {
      "s. no.": 12,
      "name of the university": "Ryazan State Medical University",
      "total fee (inr)": "₹20-25 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://rzgmu.ru",
    },
    {
      "s. no.": 13,
      "name of the university": "Northern State Medical University",
      "total fee (inr)": "₹22-26 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://nsmu.ru",
    },
    {
      "s. no.": 14,
      "name of the university": "Belgorod State National Research University",
      "total fee (inr)": "₹18-22 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://www.bsu.edu.ru/en",
    },
    {
      "s. no.": 15,
      "name of the university": "Chuvash State Medical University",
      "total fee (inr)": "₹16-20 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://www.chuvsu.ru",
    },
    {
      "s. no.": 16,
      "name of the university": "Siberian State Medical University",
      "total fee (inr)": "₹20-24 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.ssmu.ru/en",
    },
    {
      "s. no.": 17,
      "name of the university": "Mari State University",
      "total fee (inr)": "₹18-22 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://marsu.ru",
    },
    {
      "s. no.": 18,
      "name of the university": "Dagestan State Medical University",
      "total fee (inr)": "₹15-19 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://dgmu.ru",
    },
    {
      "s. no.": 19,
      "name of the university": "Kursk State Medical University",
      "total fee (inr)": "₹30-35 Lakhs",
      "medium & duration": "English, 6 Years",
      website: "https://www.kgmu.com",
    },
    {
      "s. no.": 20,
      "name of the university": "Astrakhan State Medical University",
      "total fee (inr)": "₹17-21 Lakhs",
      "medium & duration": "English & Russian, 6 Years",
      website: "https://asu.edu.ru",
    },
  ],
};
const whyStudyMBBSinRussia = [
  "Studying MBBS in Russia provides an affordable alternative to expensive medical programs in Western countries. The tuition fees in Russian universities are considerably lower, making medical education accessible without compromising on quality.",
  "Russian medical degrees are globally recognized by prestigious organizations such as the World Health Organization (WHO) and Medical Council of India (MCI/NMC). This ensures that the degree holds value and credibility worldwide.",
  "The quality of education in Russian universities is top-notch, with advanced medical infrastructure, modern laboratories, and the latest medical equipment, preparing students for the real-world challenges of healthcare.",
  "Unlike many other countries, no entrance exam is required for admission to Russian medical universities (except for NEET for Indian students). This makes the admission process more accessible and hassle-free.",
  "Many Russian medical universities offer English-medium programs, which are designed for international students, making it easier for non-Russian speaking students to understand the course material and excel in their studies.",
  "The cost of living in Russia is significantly lower than in many Western countries, making it an affordable destination for international students. Housing, food, and transportation are all reasonably priced.",
  "Students studying MBBS in Russia benefit from hands-on clinical training in well-equipped hospitals. These practical experiences are essential for developing the skills needed to become a proficient doctor.",
  "The visa process for studying in Russia is straightforward, and the country has a student-friendly environment that is conducive to academic success. The Russian government also offers support to international students during their studies.",
  "Russia is known for its safe, multicultural environment. International students from around the world live and study here, which fosters a rich cultural exchange and provides students with the opportunity to form global connections.",
  "The strong relationship between India and Russia ensures that Indian students have access to a wide network of support and a smooth transition when moving to Russia for their studies.",
  "Russian universities are well-equipped with state-of-the-art medical facilities, ensuring that students have access to the best resources to pursue their medical education.",
  "Russian medical schools focus on providing extensive practical exposure through clinical rotations and real-world medical training. This helps students gain the necessary experience to treat patients effectively upon graduation.",
  "Accommodation for international students is comfortable and affordable, with many hostels offering Indian food options to make students feel at home while adjusting to life in a new country.",
  "Russian medical universities follow European standards of medical education, ensuring that students receive a comprehensive education that meets international standards.",
  "Studying in Russia offers international networking opportunities with students from diverse cultural backgrounds. This helps students develop cross-cultural communication skills and broaden their global perspective.",
  "Russian medical universities have a high pass rate for the FMGE (Foreign Medical Graduate Examination) and NExT (National Exit Test) exams, making it easier for students to practice medicine in India and other countries upon graduation.",
  "Students have access to internship opportunities in top Russian hospitals and medical centers, providing them with the opportunity to apply their knowledge and gain valuable practical experience in a real-world setting.",
  "Unlike many other countries, there is no donation or capitation fee required for admission to medical programs in Russia, making it an affordable option for students.",
  "The MBBS curriculum in Russia is similar to that of India, which makes it easier for Indian students to transition and understand the subjects. This also helps in preparing for exams like FMGE.",
  "In addition to MBBS, students can also pursue post-graduate options in Russia or other countries, giving them opportunities to further their education and specialize in various medical fields.",
  "Learning Russian during their studies adds value to students' medical careers, as it allows them to communicate with patients, access medical literature in Russian, and enhance their employability in Russia and neighboring countries.",
  "Russia’s cold climate offers a unique living experience for students who prefer cooler weather, making it an appealing option for those who want to study in a climate different from their home country.",
  "Russian medical universities also provide research opportunities in the latest advancements in medical science. Students can work with professors on cutting-edge medical research and contribute to scientific progress.",
  "Transportation in Russia is affordable and students can avail of discounts on public transport, making it easy to travel within the country during their studies without straining their budget.",
  "Studying in Russia also offers exposure to a different healthcare system, which broadens students’ medical knowledge and provides them with diverse insights into patient care, treatment approaches, and healthcare management.",
];

const faq = [
  {
    title: "What is the cost of studying MBBS in Russia?",
    description:
      "The cost of studying MBBS in Russia is significantly lower compared to Western countries. The tuition fees typically range between ₹2.5 lakhs to ₹7 lakhs per year, depending on the university. Additionally, the cost of living is affordable, making it an economical choice for students.",
  },
  {
    title: "Is NEET required for admission to MBBS in Russia?",
    description:
      "Yes, Indian students are required to clear the NEET (National Eligibility cum Entrance Test) for admission to MBBS programs in Russia. However, no entrance exams are required for admission to Russian universities, except NEET for Indian students.",
  },
  {
    title: "Are Russian medical degrees recognized globally?",
    description:
      "Yes, Russian medical degrees are recognized globally by prestigious organizations such as the World Health Organization (WHO) and Medical Council of India (MCI/NMC). Graduates can practice medicine in many countries after clearing necessary licensing exams.",
  },
  {
    title: "Can international students study in English in Russia?",
    description:
      "Yes, many Russian universities offer MBBS programs in English for international students. These programs are designed to cater to students from non-Russian-speaking countries, making it easier to follow the curriculum.",
  },
  {
    title: "What is the duration of the MBBS course in Russia?",
    description:
      "The duration of the MBBS course in Russia is typically 6 years. This includes 5 years of academic study followed by 1 year of internship, providing students with hands-on clinical experience.",
  },
  {
    title: "Are there any scholarships available for MBBS in Russia?",
    description:
      "Yes, some Russian universities offer scholarships to international students based on academic merit or financial need. Students can check with their respective universities for available scholarship opportunities.",
  },
  {
    title: "Is the cost of living high in Russia?",
    description:
      "No, the cost of living in Russia is relatively low compared to other countries. Accommodation, food, transportation, and other living expenses are affordable, making it a budget-friendly destination for international students.",
  },
  {
    title: "What is the eligibility for MBBS in Russia?",
    description:
      "To be eligible for MBBS in Russia, students must have completed their higher secondary education (12th grade) with a minimum of 50% marks in subjects like Physics, Chemistry, and Biology. For Indian students, NEET qualification is also necessary.",
  },
  {
    title: "How is the clinical training in Russian medical universities?",
    description:
      "Russian medical universities provide extensive clinical training in well-equipped hospitals, where students gain practical experience in diagnosing and treating patients. Clinical rotations are an essential part of the MBBS program.",
  },
  {
    title: "What is the process for applying to MBBS programs in Russia?",
    description:
      "The application process for MBBS programs in Russia generally involves submitting academic documents, proof of NEET qualification (for Indian students), a passport, and other required documents. Students may need to apply directly through the university or through a recognized agent.",
  },
];

const page = () => {
  return (
    <>
   
      <div className="md:h-[300px] h-[250px] relative ">
        <img loading="lazy"
          className=" absolute size-full object-cover"
          src="/study-abroad/study-abroad-details-hero.png"
          alt="hero"
        />
        <div className=" absolute flex justify-center items-center size-full bg-[#00000069]">
          <h1 className=" font-semibold text-center text-white text-2xl md:text-3xl">
            MBBS in Russia for Indian Students
          </h1>
        </div>
      </div>
      <div className="both-side-padding  my-5 !container mx-auto flex  gap-8 justify-between ">
        <div>
          <h2 className="text-lg font-semibold">Introductions</h2>
          <p className="text-sm text-[var(--muted-color)]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
            molestiae culpa rerum eveniet, mollitia possimus voluptates
            provident quo exercitationem earum praesentium expedita, fugit
            similique voluptatem at enim, sequi dignissimos minima quod
            molestias soluta doloribus repudiandae odit! Nam maiores
            necessitatibus, autem, est explicabo voluptatum corrupti vitae
            placeat consectetur, minima quos modi.
          </p>
          <p className=" my-3 text-sm text-[var(--muted-color)]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
            possimus earum debitis id reiciendis enim ipsum minima veritatis
            quis ullam doloremque corrupti nobis inventore cupiditate corporis
            deserunt dolore, vitae nisi ut eveniet quisquam exercitationem!
            Iusto illo laudantium facere eos asperiores sunt, eligendi eveniet
            consectetur reiciendis minus aperiam sint ipsam sed excepturi
            reprehenderit blanditiis, consequatur esse eius culpa vitae vero at
            nihil et. Eius, sequi ipsam! Officia, sunt, blanditiis, doloremque
            maxime vero aspernatur debitis ea neque ut recusandae eum tenetur
            ipsam sequi qui! Quidem facere aperiam temporibus earum sit laborum.
            Nesciunt et dolorem quae, placeat quod tenetur blanditiis
            repudiandae sapiente. Ab.
          </p>
        </div>
        <img loading="lazy"
          className="hidden md:block size-[15rem] object-contain rounded-md"
          src="/study-abroad/study-abroad-details-info-r.png"
          alt="info"
        />
      </div>
      <div className="bg-gradient-to-r from-[var(--color1)] to-[var(--color2)]">
        <div className="both-side-padding p-4 md:pb-1  my-5 !container mx-auto relative flex justify-between">
          <div className="flex flex-col justify-center md:pl-3">
            <p className="text-sm text-[#ffffffde] uppercase">Mbbs in india</p>
            <h4 className="font-bold  text-xl text-white ">
              Top Government University in India
            </h4>
            <p className="text-sm text-[#ffffffde]">Admission Open 2024-2025</p>

            <button className="shadow-md w-fit mt-5 bg-[var(--color2)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--color2)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border border-transparent hover:border-white py-2">
              Apply Now <FaLongArrowAltRight />
            </button>
          </div>
          <div>
            <img loading="lazy"
              src="/Others/apply-college.png"
              alt="apply-mbbs"
              className="-mb-3 pt-3 hidden md:block"
            />
          </div>
        </div>
      </div>
      <div className="both-side-padding my-5 !container mx-auto">
        <MajorTable tableData={mbbsRussiaFacts} />
      </div>
      <div className="bg-[var(--college-card-bg-color)] py-5">
        <div className="both-side-padding !container mx-auto">
          <div className="text-center pb-5">
            <h2 className="text-lg font-semibold">Why study MBBS in Russia</h2>
            <p className="text-sm text-[var(--muted-color)]">
              Russia offers affordable, high-quality MBBS education with
              globally recognized degrees. With no entrance exams (except NEET),
              English-medium programs, modern facilities, and a safe
              multicultural environment, it’s an ideal destination for
              international students seeking excellent medical training at a low
              cost.
            </p>
          </div>
          <ul className=" list-disc space-y-2">
            {whyStudyMBBSinRussia.map((item, index) => (
              <li className="text-sm" key={index}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="both-side-padding my-5 !container mx-auto">
        <MajorTable tableData={mbbsRussiaCost} />

        <div className="flex mt-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>

        <div className="mt-5">
          <h2 className="text-lg font-semibold mb-3">Recommended College</h2>
          <CollegeCardSlide object={dummyColleges} />
        </div>
      </div>
      <div className="both-side-padding my-5 !container mx-auto">
        <h2 className="text-lg font-semibold mb-3">
          FAQ&apos;s About MBBS in Rissia !
        </h2>
        <MajorAccordion object={faq} />
      </div>
    </>
  );
};

export default page;
