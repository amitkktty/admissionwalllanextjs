"use client";

import ArticleCard from "../ArticleCard";
import MajorPagination from "../MajorPagination";

const articles = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence in Healthcare",
    date: "2025-02-17",
    time: "10:30 AM",
    category: "Technology",
    desc: "Artificial Intelligence is transforming the healthcare industry by improving diagnostics, personalized treatment, and patient care.",
    img: "https://example.com/images/ai-healthcare.jpg",
  },
  {
    id: 2,
    title: "India’s Startups are Revolutionizing Fintech",
    date: "2025-02-16",
    time: "12:15 PM",
    category: "Business",
    desc: "Fintech startups in India are leveraging digital payments, blockchain, and AI to redefine the financial sector.",
    img: "https://example.com/images/fintech-india.jpg",
  },
  {
    id: 3,
    title: "Climate Change and Its Impact on Agriculture",
    date: "2025-02-15",
    time: "09:45 AM",
    category: "Environment",
    desc: "Rising temperatures and unpredictable weather patterns are affecting global food production and agricultural sustainability.",
    img: "https://example.com/images/climate-agriculture.jpg",
  },
  {
    id: 4,
    title: "Exploring the Advancements in Space Technology",
    date: "2025-02-14",
    time: "04:30 PM",
    category: "Science",
    desc: "Recent breakthroughs in space exploration, including reusable rockets and deep-space missions, are shaping the future of astronomy.",
    img: "https://example.com/images/space-tech.jpg",
  },
  {
    id: 5,
    title: "How Artificial Intelligence is Changing Education",
    date: "2025-02-13",
    time: "08:00 AM",
    category: "Education",
    desc: "AI-powered learning tools are personalizing education, making it more accessible and efficient for students worldwide.",
    img: "https://example.com/images/ai-education.jpg",
  },
  {
    id: 6,
    title: "Top 10 Programming Languages to Learn in 2025",
    date: "2025-02-12",
    time: "11:20 AM",
    category: "Technology",
    desc: "From Python to Rust, discover the most in-demand programming languages and their applications in the tech industry.",
    img: "https://example.com/images/programming-languages.jpg",
  },
  {
    id: 7,
    title: "The Role of Renewable Energy in India’s Growth",
    date: "2025-02-11",
    time: "03:15 PM",
    category: "Environment",
    desc: "India is rapidly adopting solar and wind energy as part of its commitment to sustainable development and carbon neutrality.",
    img: "https://example.com/images/renewable-energy.jpg",
  },
  {
    id: 8,
    title: "Mental Health Awareness in the Workplace",
    date: "2025-02-10",
    time: "02:50 PM",
    category: "Health & Wellness",
    desc: "Companies are prioritizing employee well-being by integrating mental health support into corporate policies.",
    img: "https://example.com/images/mental-health-work.jpg",
  },
  {
    id: 9,
    title: "The Rise of Electric Vehicles in India",
    date: "2025-02-09",
    time: "07:40 AM",
    category: "Automobile",
    desc: "Government initiatives and technological advancements are driving the rapid adoption of electric vehicles across India.",
    img: "https://example.com/images/electric-vehicles.jpg",
  },
  {
    id: 10,
    title: "The Evolution of E-commerce in India",
    date: "2025-02-08",
    time: "06:30 PM",
    category: "Business",
    desc: "With the rise of online shopping and digital payments, e-commerce in India is set to expand further in the coming years.",
    img: "https://example.com/images/ecommerce-india.jpg",
  },
];

const AuthorPageArticles = ({ author_id }) => {
    const handlePageChange = (page) => {
        console.log("Current Page:", page);
      };
  return (
    <>
    <div className=" space-y-3 mt-3">
      {articles.map((article, index) => (
        <ArticleCard key={index} object={article} />
      ))}
    </div>
    <div className="my-3">
      <MajorPagination totalPages={50} onPageChange={handlePageChange} />
    </div>
    </>
  );
};

export default AuthorPageArticles;
