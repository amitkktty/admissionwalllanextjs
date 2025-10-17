import React from "react";
import Link from "next/link";
import { FaBookOpen, FaGlobeAsia, FaArrowRight, FaNewspaper, FaQuoteLeft, FaQuestionCircle, FaCamera, FaMapMarkerAlt, FaUsers, FaLanguage, FaMoneyBill, FaClock } from "react-icons/fa";
import CollegeCard from "@/components/CollegeCard";
import UniversityCardStudyAbroad from "@/components/UniversityCardStudyAbroad";
import BlogListingCard from "@/components/BlogListingCard";

// Dummy data for now
const countryData = {
  name: "United States of America",
  flag: "https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg",
  heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  overview: `The United States of America (USA) is a global leader in higher education, offering a diverse range of programs and world-renowned universities. With a vibrant campus life, cutting-edge research, and a multicultural environment, the USA attracts students from all over the world.`,
  quickFacts: {
    capital: "Washington, D.C.",
    population: "331 million",
    language: "English",
    currency: "US Dollar (USD)",
    timezone: "UTC−4 to −12, +10, +11"
  },
  topUniversities: [
    {
      object: {
        id: 1,
        name: "Harvard University",
        country: "USA",
        ranking: 1,
        description: "A world-renowned Ivy League university in Cambridge, MA, known for academic excellence and global impact."
      }
    },
    {
      object: {
        id: 2,
        name: "Stanford University",
        country: "USA",
        ranking: 2,
        description: "A top private research university in California, famous for innovation and entrepreneurship."
      }
    },
    {
      object: {
        id: 3,
        name: "MIT",
        country: "USA",
        ranking: 3,
        description: "Massachusetts Institute of Technology, a leader in science, engineering, and technology."
      }
    },
    {
      object: {
        id: 4,
        name: "UC Berkeley",
        country: "USA",
        ranking: 4,
        description: "A prestigious public research university in Berkeley, California."
      }
    }
  ],
  topColleges: [
    {
      object: {
        id: 101,
        college_name: "California Institute of Technology",
        slug: "caltech",
        banner: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
        logo: "https://upload.wikimedia.org/wikipedia/en/7/7c/Caltech_seal.svg",
        city_name: "Pasadena, CA",
        approved_by: "UGC",
        established_year: "1891",
        popular_name: "Caltech",
        popular_courses: "Physics, Engineering",
        courses: [{ name: "Physics", slug: "physics" }, { name: "Engineering", slug: "engineering" }],
        rating: 9.8,
        popular_course_fee_duration: "1st Yr Fees",
        popular_course_fee: "$50,000",
        reviewCount: 1200,
        description: "A top science and engineering college.",
      }
    },
    {
      object: {
        id: 102,
        college_name: "Princeton University",
        slug: "princeton",
        banner: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80",
        logo: "https://upload.wikimedia.org/wikipedia/en/7/71/Princeton_seal.svg",
        city_name: "Princeton, NJ",
        approved_by: "UGC",
        established_year: "1746",
        popular_name: "Princeton",
        popular_courses: "Economics, Public Policy",
        courses: [{ name: "Economics", slug: "economics" }, { name: "Public Policy", slug: "public-policy" }],
        rating: 9.7,
        popular_course_fee_duration: "1st Yr Fees",
        popular_course_fee: "$48,000",
        reviewCount: 1100,
        description: "A historic Ivy League college.",
      }
    }
  ],
  popularCourses: [
    "Computer Science",
    "Business Administration",
    "Engineering",
    "Medicine",
    "Law",
  ],
  admissionProcess: [
    "Choose your course and university.",
    "Prepare required documents (transcripts, SOP, LOR, etc.).",
    "Take standardized tests (SAT, GRE, TOEFL, IELTS, etc.).",
    "Apply online through university portals.",
    "Attend interviews (if required).",
    "Receive offer letter and apply for visa.",
  ],
  news: [
    {
      title: "US Universities Announce New Scholarships for International Students",
      date: "2024-05-01",
      summary: "Several top US universities have introduced new scholarships aimed at supporting international students for the 2024-25 academic year.",
      link: "#"
    },
    {
      title: "STEM OPT Extension Policy Updated",
      date: "2024-04-15",
      summary: "The US government has updated its STEM OPT extension policy, making it easier for international graduates to work in the US.",
      link: "#"
    }
  ],
  blogs: [
    {
      object: {
        id: 201,
        title: "How to Choose the Right University in the USA",
        slug: "choose-right-university-usa",
        blog_image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
        name: "Study Tips",
        description: "Choosing the right university can be challenging. Here are some tips to help you make an informed decision...",
        publish_date: "2024-03-20 10:00:00",
        likes: 42
      }
    },
    {
      object: {
        id: 202,
        title: "Top 5 Cities for International Students in the USA",
        slug: "top-5-cities-international-students-usa",
        blog_image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80",
        name: "Student Life",
        description: "Discover the best cities in the USA for international students, offering great education and vibrant student life...",
        publish_date: "2024-02-10 14:30:00",
        likes: 35
      }
    }
  ],
  testimonials: [
    {
      name: "Aarav Patel",
      country: "India",
      text: "Studying in the USA has been a life-changing experience. The diversity and quality of education are unmatched!",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Sofia Garcia",
      country: "Spain",
      text: "I found amazing research opportunities and made friends from all over the world.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ],
  faqs: [
    {
      question: "What are the English language requirements?",
      answer: "Most universities require TOEFL or IELTS scores. Minimum scores vary by institution."
    },
    {
      question: "Can I work while studying in the USA?",
      answer: "Yes, international students can work part-time on campus and may be eligible for internships."
    }
  ],
  gallery: [
    "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80"
  ]
};

const CountryDetailsPage = () => {
  return (
    <div className="container both-side-padding mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative rounded-xl overflow-hidden mb-10 shadow-lg">
        <img src={countryData.heroImage} alt={countryData.name + ' landscape'} className="w-full h-56 object-cover object-center" />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center text-white">
          <img src={countryData.flag} alt={countryData.name + ' flag'} className="w-14 h-10 rounded shadow mb-2" />
          <h1 className="text-4xl font-bold drop-shadow mb-2">{countryData.name}</h1>
          <p className="max-w-2xl mx-auto text-lg drop-shadow">A world of opportunities for international students</p>
        </div>
      </div>

      {/* Quick Facts */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaMapMarkerAlt /> Quick Facts</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          <div className="bg-[var(--lighter-bg-color)] p-4 rounded flex flex-col items-center">
            <FaMapMarkerAlt className="text-2xl text-[var(--active-color)] mb-1" />
            <span className="font-bold">Capital</span>
            <span className="text-sm text-[var(--muted-color)]">{countryData.quickFacts.capital}</span>
          </div>
          <div className="bg-[var(--lighter-bg-color)] p-4 rounded flex flex-col items-center">
            <FaUsers className="text-2xl text-[var(--active-color)] mb-1" />
            <span className="font-bold">Population</span>
            <span className="text-sm text-[var(--muted-color)]">{countryData.quickFacts.population}</span>
          </div>
          <div className="bg-[var(--lighter-bg-color)] p-4 rounded flex flex-col items-center">
            <FaLanguage className="text-2xl text-[var(--active-color)] mb-1" />
            <span className="font-bold">Language</span>
            <span className="text-sm text-[var(--muted-color)]">{countryData.quickFacts.language}</span>
          </div>
          <div className="bg-[var(--lighter-bg-color)] p-4 rounded flex flex-col items-center">
            <FaMoneyBill className="text-2xl text-[var(--active-color)] mb-1" />
            <span className="font-bold">Currency</span>
            <span className="text-sm text-[var(--muted-color)]">{countryData.quickFacts.currency}</span>
          </div>
          <div className="bg-[var(--lighter-bg-color)] p-4 rounded flex flex-col items-center">
            <FaClock className="text-2xl text-[var(--active-color)] mb-1" />
            <span className="font-bold">Timezone</span>
            <span className="text-sm text-[var(--muted-color)]">{countryData.quickFacts.timezone}</span>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2"><FaGlobeAsia /> Country Overview</h2>
        <p className="text-[var(--muted-color)] leading-relaxed">{countryData.overview}</p>
      </section>

      {/* Top Universities */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">Top Universities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {countryData.topUniversities.map((uni, idx) => (
            <UniversityCardStudyAbroad key={idx} object={uni.object} />
          ))}
        </div>
      </section>

      {/* Top Colleges */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">Top Colleges</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {countryData.topColleges.map((college, idx) => (
            <CollegeCard key={idx} object={college.object} />
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2"><FaBookOpen /> Popular Courses</h2>
        <div className="flex flex-wrap gap-2">
          {countryData.popularCourses.map((course, idx) => (
            <span key={idx} className="bg-[var(--active-color)] text-white px-3 py-1 rounded-full text-sm font-medium">
              {course}
            </span>
          ))}
        </div>
      </section>

      {/* Admission Process */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2"><FaArrowRight /> Admission Process</h2>
        <ol className="list-decimal list-inside space-y-1 text-[var(--muted-color)]">
          {countryData.admissionProcess.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </section>

      {/* Latest News */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2"><FaNewspaper /> Latest News</h2>
        <ul className="space-y-4">
          {countryData.news.map((news, idx) => (
            <li key={idx} className="bg-[var(--lighter-bg-color)] p-4 rounded shadow">
              <Link href={news.link} className="font-bold text-[var(--active-color)] hover:underline text-lg">{news.title}</Link>
              <div className="text-xs text-[var(--muted-color)] mb-1">{news.date}</div>
              <p className="text-sm text-[var(--muted-color)]">{news.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Blogs */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">Related Blogs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {countryData.blogs.map((blog, idx) => (
            <BlogListingCard key={idx} object={blog.object} />
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaQuoteLeft /> Student Testimonials</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {countryData.testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-[var(--lighter-bg-color)] p-6 rounded shadow flex flex-col items-center text-center">
              <img src={testimonial.avatar} alt={testimonial.name} className="w-16 h-16 rounded-full mb-2 border-2 border-[var(--active-color)]" />
              <p className="italic text-[var(--muted-color)] mb-2">{testimonial.text}</p>
              <span className="font-bold text-[var(--active-color)]">{testimonial.name}</span>
              <span className="text-xs text-[var(--muted-color)]">{testimonial.country}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaQuestionCircle /> Frequently Asked Questions</h2>
        <div className="space-y-4">
          {countryData.faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border rounded p-4 shadow">
              <div className="font-semibold text-[var(--active-color)] mb-1">Q: {faq.question}</div>
              <div className="text-[var(--muted-color)]">A: {faq.answer}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><FaCamera /> Photo Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {countryData.gallery.map((img, idx) => (
            <div key={idx} className="overflow-hidden rounded shadow">
              <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-32 object-cover object-center transition-transform duration-300 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <div className="mt-12 flex justify-center">
        <Link href="/apply" className="bg-[var(--active-color)] hover:bg-[var(--active-color-hover)] text-white px-8 py-3 rounded-full font-bold text-lg shadow transition-all duration-200">
          Apply to Study in {countryData.name}
        </Link>
      </div>
    </div>
  );
};

export default CountryDetailsPage;
