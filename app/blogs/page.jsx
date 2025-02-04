import BlogListingCard from "@/components/BlogListingCard";
import RenderPagination from "@/components/CombinedDetails/RenderPagination";
import CommentForm from "@/components/MajorComponents/CommentForm";
import MajorAccordion from "@/components/MajorComponents/MajorAccordion";
import News from "@/components/MajorComponents/News";
import SmButton from "@/components/SmButton";
import SearchDropdown from "@/components/test/SearchDropdown";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";

const page = () => {
  const indianColleges = [
    "Indian Institute of Technology Bombay (IIT Bombay)",
    "Indian Institute of Technology Delhi (IIT Delhi)",
    "Indian Institute of Technology Kanpur (IIT Kanpur)",
    "Indian Institute of Technology Kharagpur (IIT Kharagpur)",
    "Indian Institute of Technology Madras (IIT Madras)",
    "Indian Institute of Technology Roorkee (IIT Roorkee)",
    "Indian Institute of Technology Guwahati (IIT Guwahati)",
    "Indian Institute of Science Bangalore (IISc)",
    "University of Delhi",
    "Banaras Hindu University (BHU)",
    "Jawaharlal Nehru University (JNU)",
    "University of Mumbai",
    "Indian Institute of Management Ahmedabad (IIM Ahmedabad)",
    "Indian Institute of Management Bangalore (IIM Bangalore)",
    "Indian Institute of Management Calcutta (IIM Calcutta)",
    "Indian Institute of Management Lucknow (IIM Lucknow)",
    "Indian Institute of Management Kozhikode (IIM Kozhikode)",
    "Indian Institute of Management Indore (IIM Indore)",
    "Indian Institute of Management Udaipur (IIM Udaipur)",
    "Indian Institute of Management Shillong (IIM Shillong)",
    "Indian Institute of Management Rohtak (IIM Rohtak)",
    "Indian Institute of Management Ranchi (IIM Ranchi)",
    "Indian Institute of Management Trichy (IIM Trichy)",
    "Indian Institute of Management Kashipur (IIM Kashipur)",
    "Indian Institute of Management Bodh Gaya (IIM Bodh Gaya)",
    "University of Calcutta",
    "University of Hyderabad",
    "University of Pune",
    "University of Chennai",
    "University of Kolkata",
    "Jawaharlal Nehru Technological University Hyderabad (JNTU Hyderabad)",
    "Manipal Academy of Higher Education (MAHE)",
    "Birla Institute of Technology and Science (BITS Pilani)",
    "Amity University",
    "Shiv Nadar University",
    "VIT University (VIT Vellore)",
    "Sastra University",
    "National Institute of Technology Trichy (NIT Trichy)",
    "National Institute of Technology Surathkal (NIT Surathkal)",
    "National Institute of Technology Warangal (NIT Warangal)",
    "National Institute of Technology Rourkela (NIT Rourkela)",
    "National Institute of Technology Durgapur (NIT Durgapur)",
    "National Institute of Technology Calicut (NIT Calicut)",
    "National Institute of Technology Jamshedpur (NIT Jamshedpur)",
    "National Institute of Technology Kurukshetra (NIT Kurukshetra)",
    "National Institute of Technology Patna (NIT Patna)",
    "National Institute of Technology Jaipur (NIT Jaipur)",
    "University of Rajasthan",
    "Symbiosis International University",
    "Shree Guru Gobind Singh Tricentenary University",
    "Jamia Millia Islamia",
    "Aligarh Muslim University (AMU)",
    "Tata Institute of Social Sciences (TISS)",
    "National Law School of India University (NLSIU)",
    "National Academy of Legal Studies and Research (NALSAR)",
    "Rajiv Gandhi Institute of Petroleum Technology",
    "Bennett University",
    "Lovely Professional University (LPU)",
    "The Northcap University",
    "The University of Ahmedabad",
    "Dr. Babasaheb Ambedkar Marathwada University",
    "Chandigarh University",
    "Gujarat University",
    "Delhi Technological University (DTU)",
    "Birla Institute of Technology (BIT Mesra)",
    "Indian Agricultural Research Institute (IARI)",
    "Institute of Chemical Technology Mumbai (ICT Mumbai)",
    "Institute of Rural Management Anand (IRMA)",
    "Hindustan Institute of Technology and Science",
    "Jaypee Institute of Information Technology",
    "University of Science and Technology",
    "Indian Institute of Mass Communication (IIMC)",
    "National Institute of Fashion Technology (NIFT)",
    "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
    "University of Madras",
    "Jadavpur University",
    "Techno India University",
    "KIIT University",
    "UPES Dehradun",
    "Birla Institute of Technology, Mesra",
    "School of Planning and Architecture",
    "NIT Delhi",
    "NIT Bhopal",
    "Shivaji University",
    "Dr. Ram Manohar Lohia National Law University",
    "University of Mumbai",
    "Shiv Nadar University",
    "University of Allahabad",
    "Maharashtra Institute of Technology (MIT)",
    "Mysore University",
    "Jain University",
    "Patna University",
    "Sardar Vallabhbhai National Institute of Technology (SVNIT)",
    "IIT Bhubaneswar",
    "IIT Gandhinagar",
    "IIT Jodhpur",
    "IIT Indore",
    "IIT Mandi",
    "IIT Patna",
  ];
  const blogs = [
    {
      id: 1,
      img: "https://via.placeholder.com/150",
      tag: "Technology",
      title: "The Future of Web Development",
      desc: "In this post, we explore the ever-evolving landscape of web development. Modern technologies like React, Next.js, and GraphQL are reshaping the way we build web applications. We also dive into the rise of AI-driven tools that enhance web development workflows, the importance of serverless architecture, and the shift towards a mobile-first approach. The future promises a more connected, efficient, and automated development environment.",
      date: "2025-01-15",
      time: "12:30 PM",
    },
    {
      id: 2,
      img: "https://via.placeholder.com/150",
      tag: "Health",
      title: "The Benefits of a Balanced Diet",
      desc: "A balanced diet is the foundation of good health. It provides the essential nutrients your body needs to function properly, including proteins, vitamins, minerals, and healthy fats. In this blog post, we discuss how eating a variety of foods from all the food groups can help maintain energy levels, support immune function, and promote overall well-being. We also highlight the long-term benefits of healthy eating habits in preventing chronic diseases.",
      date: "2025-01-12",
      time: "10:00 AM",
    },
    {
      id: 3,
      img: "https://via.placeholder.com/150",
      tag: "Business",
      title: "Starting Your Own Startup",
      desc: "Starting a business from the ground up can be both exciting and challenging. In this post, we provide a step-by-step guide to help you navigate the complexities of launching your own startup. From ideation and market research to securing funding and scaling your business, we cover the essential aspects every entrepreneur should consider. We also share tips from successful founders and highlight common pitfalls to avoid on your startup journey.",
      date: "2025-01-10",
      time: "9:00 AM",
    },
    {
      id: 4,
      img: "https://via.placeholder.com/150",
      tag: "Design",
      title: "Principles of Great UI Design",
      desc: "UI design plays a critical role in user experience, making it essential for developers and designers to understand the core principles of great UI design. This post covers the fundamental aspects of UI design, including consistency, clarity, feedback, and simplicity. We also explore color theory, typography, and visual hierarchy, showing how these elements combine to create intuitive and user-friendly interfaces. Great UI design is more than aesthetics—it's about enhancing the user's interaction with the product.",
      date: "2025-01-08",
      time: "3:15 PM",
    },
    {
      id: 5,
      img: "https://via.placeholder.com/150",
      tag: "Science",
      title: "The Wonders of Space Exploration",
      desc: "Space exploration has fascinated humanity for centuries, and recent technological advancements have opened up new possibilities for discovering the mysteries of the universe. In this blog, we delve into the latest achievements in space exploration, including the missions to Mars, the discovery of exoplanets, and the potential for human colonization of other planets. We also examine the role of private companies in space exploration and how space missions are contributing to scientific research on Earth.",
      date: "2025-01-05",
      time: "8:45 AM",
    },
  ];

  const faQ = [
    {
      title: "What is the duration of the B.Tech program?",
      description:
        "The B.Tech program is typically designed to span 4 years, which are divided into 8 semesters. Each semester includes a balanced combination of theoretical coursework, practical lab sessions, and project-based assignments. In addition, most B.Tech programs incorporate internships or industry exposure in the later stages of the program, allowing students to apply their learning in real-world scenarios. The program structure ensures that students receive a well-rounded education with opportunities to build both technical and soft skills.",
    },
    {
      title: "What specializations are available in B.Tech?",
      description:
        "The B.Tech program offers a wide range of specializations to cater to diverse interests and career goals. Popular specializations include Computer Science Engineering, Mechanical Engineering, Electrical Engineering, Civil Engineering, Electronics and Communication Engineering, and Information Technology. Each specialization focuses on specific industry needs, ensuring that graduates have the necessary expertise to succeed in their chosen field. Some institutions also offer niche specializations such as Artificial Intelligence, Robotics, Data Science, and Biotechnology to align with emerging trends in technology.",
    },
    {
      title: "What are the eligibility criteria for admission?",
      description:
        "To be eligible for admission to a B.Tech program, candidates must have completed their 12th standard with a focus on core subjects such as Physics, Chemistry, and Mathematics. A minimum percentage or grade, often around 50% to 60%, is required, although this can vary depending on the institution and entrance exam. Most institutes also require candidates to clear a national, state, or institutional-level entrance exam, such as JEE Main, JEE Advanced, or other equivalent exams. Additionally, some institutions may have specific reservation policies for different categories of students.",
    },
    {
      title: "How is the B.Tech program structured?",
      description:
        "The B.Tech program is structured to provide students with a solid foundation in engineering principles while also offering flexibility to specialize in various areas. The program typically starts with foundational courses in mathematics, physics, chemistry, and basic engineering concepts. As students progress, they delve into more advanced subjects related to their chosen specialization. The curriculum includes lectures, tutorials, hands-on lab work, and group projects to foster teamwork and practical problem-solving skills. In the final year, students often work on capstone projects or thesis work, which are integral to their learning and often involve collaborations with industry partners.",
    },
    {
      title: "What is the scope after completing a B.Tech?",
      description:
        "Upon completing a B.Tech degree, students have multiple career paths to explore. Many graduates opt to enter the workforce in industries such as software development, manufacturing, infrastructure, telecommunications, and research and development. Popular job roles include software engineer, hardware engineer, civil engineer, and mechanical designer. Alternatively, graduates may choose to further their studies by pursuing a Master's degree (M.Tech), which offers deeper knowledge and can lead to higher-level positions. For those interested in management, an MBA could also be a viable option. The technical skills gained during B.Tech open doors to international opportunities in global tech companies and startups.",
    },
    {
      title: "Is there any provision for scholarships?",
      description:
        "Yes, many B.Tech institutions offer scholarships to support students financially. These scholarships can be based on merit, financial need, or performance in entrance exams. For instance, top-performing students may receive merit-based scholarships, while government schemes offer financial aid to students from economically weaker sections. Private organizations and industries also sponsor scholarships for students excelling in certain engineering domains. Some institutions may also offer fee waivers or discounts for students from underrepresented or marginalized communities. Students should explore all available scholarship options and apply early to benefit from these opportunities.",
    },
    {
      title: "What entrance exams are required for admission?",
      description:
        "Admission to B.Tech programs typically requires students to clear an entrance exam. The most widely recognized exam is the Joint Entrance Examination (JEE), which is conducted in two parts: JEE Main and JEE Advanced. JEE Main is used for admission to most engineering colleges, while JEE Advanced is required for admission to the prestigious IITs (Indian Institutes of Technology). In addition to JEE, many states conduct their own entrance exams, such as BITSAT, VITEEE, and SRMJEEE, for admission to local universities. Some institutions also have their own admission exams or may offer direct admissions based on 12th-grade marks or prior academic performance.",
    },
    {
      title: "Are there any internships during the B.Tech program?",
      description:
        "Yes, internships are an integral part of most B.Tech programs. These internships typically take place during the summer or winter breaks and provide students with the opportunity to gain hands-on experience in the industry. Internships allow students to apply their academic knowledge to real-world problems, giving them practical insights into the workings of the engineering and technology sectors. Students often work with industry professionals, which can help them develop important professional skills such as communication, project management, and problem-solving. Successful internships may also lead to job offers from the host company or help students build valuable connections for future employment.",
    },
    {
      title: "What kind of job opportunities are available after B.Tech?",
      description:
        "Graduates of the B.Tech program are highly sought after by employers across a variety of industries. Common job roles include software developer, systems engineer, civil engineer, mechanical engineer, electrical engineer, data analyst, and project manager. Many students find employment in tech companies, manufacturing firms, research labs, construction companies, and telecom sectors. Additionally, B.Tech graduates have the option to work in emerging fields like Artificial Intelligence, Machine Learning, Cybersecurity, and Robotics. The growing demand for skilled engineers in both traditional and cutting-edge industries ensures a steady supply of job opportunities for B.Tech graduates.",
    },
  ];
  const collegeNews = [
    {
      title: "College Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "https://example.com/images/news_1.jpg",
      description:
        "A grand event celebrating culture and education, bringing together students from various disciplines to showcase their talents.",
      category: "college",
    },
    {
      title: "IIT Bombay Hosts Tech Meet 2024",
      date: "2024-11-22",
      imgUrl: "https://example.com/images/news_2.jpg",
      description:
        "A premier technical conference featuring keynote speakers from the industry and innovative student projects.",
      category: "college",
    },
    {
      title: "Christ University Celebrates Annual Day",
      date: "2024-10-05",
      imgUrl: "https://example.com/images/news_3.jpg",
      description:
        "An eventful day marking the achievements of students and faculty with cultural programs and awards.",
      category: "college",
    },
    {
      title: "DU Introduces New Undergraduate Programs",
      date: "2024-09-15",
      imgUrl: "https://example.com/images/news_4.jpg",
      description:
        "University of Delhi announces innovative undergraduate courses to adapt to modern educational needs.",
      category: "education",
    },
    {
      title: "St. Stephen's Organizes Alumni Reunion",
      date: "2024-08-25",
      imgUrl: "https://example.com/images/news_5.jpg",
      description:
        "A memorable gathering for alumni to reconnect and share their experiences.",
      category: "college",
    },
    {
      title: "National Law School Tops NIRF Rankings 2024",
      date: "2024-07-18",
      imgUrl: "https://example.com/images/news_6.jpg",
      description:
        "NLSIU retains its position as the leading law school in India according to the NIRF rankings.",
      category: "rankings",
    },
    {
      title: "Loyola College Launches Research Initiative",
      date: "2024-06-10",
      imgUrl: "https://example.com/images/news_7.jpg",
      description:
        "A groundbreaking research initiative focusing on sustainable development and environmental science.",
      category: "research",
    },
    {
      title: "ISB Hyderabad Opens Admissions for 2025 Batch",
      date: "2024-05-20",
      imgUrl: "https://example.com/images/news_8.jpg",
      description:
        "Indian School of Business begins the application process for its prestigious management programs.",
      category: "admissions",
    },
    {
      title: "Anna University Hosts National Science Fair",
      date: "2024-04-15",
      imgUrl: "https://example.com/images/news_9.jpg",
      description:
        "An event showcasing innovative projects from students across the country.",
      category: "science",
    },
    {
      title: "IIM Ahmedabad Introduces New Leadership Program",
      date: "2024-03-12",
      imgUrl: "https://example.com/images/news_10.jpg",
      description:
        "The program focuses on nurturing future business leaders with a global perspective.",
      category: "education",
    },
    {
      title: "JNU Organizes International Literature Festival",
      date: "2024-02-28",
      imgUrl: "https://example.com/images/news_11.jpg",
      description:
        "A celebration of literature with renowned authors and literary enthusiasts.",
      category: "college",
    },
    {
      title: "SRM University Expands Engineering Facilities",
      date: "2024-02-10",
      imgUrl: "https://example.com/images/news_12.jpg",
      description:
        "The addition of new labs and research centers aims to enhance the student learning experience.",
      category: "infrastructure",
    },
    {
      title: "BITS Pilani Offers Scholarships for Women in STEM",
      date: "2024-01-25",
      imgUrl: "https://example.com/images/news_13.jpg",
      description:
        "A new scholarship program to encourage female students to pursue STEM careers.",
      category: "scholarships",
    },
    {
      title: "Aligarh Muslim University Hosts Cultural Fest",
      date: "2023-12-10",
      imgUrl: "https://example.com/images/news_14.jpg",
      description: "A vibrant celebration of cultural diversity and heritage.",
      category: "college",
    },
    {
      title: "IIT Delhi Ranked Best Engineering College in India",
      date: "2023-11-30",
      imgUrl: "https://example.com/images/news_15.jpg",
      description:
        "The latest rankings place IIT Delhi at the top among engineering institutions in India.",
      category: "rankings",
    },
    {
      title: "Jadavpur University Achieves NAAC A++ Accreditation",
      date: "2023-10-20",
      imgUrl: "https://example.com/images/news_16.jpg",
      description:
        "The university is recognized for its academic excellence and research contributions.",
      category: "recognition",
    },
    {
      title: "IIM Bangalore Hosts Global Startup Summit",
      date: "2023-09-15",
      imgUrl: "https://example.com/images/news_17.jpg",
      description:
        "A platform for startups to showcase their innovations and connect with investors.",
      category: "entrepreneurship",
    },
    {
      title: "Osmania University Celebrates Centenary Year",
      date: "2023-08-05",
      imgUrl: "https://example.com/images/news_18.jpg",
      description:
        "A series of events and programs to mark 100 years of excellence in education.",
      category: "college",
    },
    {
      title: "Amity University Introduces AI and Data Science Program",
      date: "2023-07-10",
      imgUrl: "https://example.com/images/news_19.jpg",
      description:
        "A cutting-edge program designed to meet the growing demand for AI professionals.",
      category: "education",
    },
    {
      title: "Banaras Hindu University Hosts Yoga Retreat",
      date: "2023-06-15",
      imgUrl: "https://example.com/images/news_20.jpg",
      description:
        "A week-long retreat promoting mental and physical well-being.",
      category: "wellness",
    },
    {
      title: "VIT Vellore Conducts Hackathon 2024",
      date: "2023-05-25",
      imgUrl: "https://example.com/images/news_21.jpg",
      description:
        "An intense 24-hour coding challenge for students to solve real-world problems.",
      category: "technology",
    },
    {
      title: "NIT Trichy Launches Green Campus Initiative",
      date: "2023-04-18",
      imgUrl: "https://example.com/images/news_22.jpg",
      description:
        "A project focusing on sustainability and eco-friendly campus practices.",
      category: "environment",
    },
    {
      title: "JMI Conducts Career Guidance Workshop",
      date: "2023-03-12",
      imgUrl: "https://example.com/images/news_23.jpg",
      description: "Aimed at helping students make informed career choices.",
      category: "guidance",
    },
    {
      title: "Shiv Nadar University Wins International Research Grant",
      date: "2023-02-05",
      imgUrl: "https://example.com/images/news_24.jpg",
      description:
        "The grant supports innovative research in renewable energy.",
      category: "research",
    },
    {
      title: "Presidency University Introduces Online MBA Program",
      date: "2023-01-10",
      imgUrl: "https://example.com/images/news_25.jpg",
      description:
        "A flexible program for working professionals seeking advanced education.",
      category: "education",
    },
    {
      title: "Sastra University Hosts Robotics Championship",
      date: "2022-12-15",
      imgUrl: "https://example.com/images/news_26.jpg",
      description:
        "Students compete to build innovative robots and solve complex tasks.",
      category: "technology",
    },
    {
      title: "Panjab University Collaborates with International Universities",
      date: "2022-11-22",
      imgUrl: "https://example.com/images/news_27.jpg",
      description:
        "New partnerships to facilitate student exchange and collaborative research.",
      category: "collaboration",
    },
    {
      title: "IGNOU Expands Distance Learning Programs",
      date: "2022-10-05",
      imgUrl: "https://example.com/images/news_28.jpg",
      description:
        "New courses added to cater to a broader audience of learners.",
      category: "education",
    },
    {
      title: "University of Hyderabad Develops COVID-19 Vaccine",
      date: "2022-09-15",
      imgUrl: "https://example.com/images/news_29.jpg",
      description: "A breakthrough contribution to public health research.",
      category: "research",
    },
    {
      title: "KIIT Bhubaneswar Hosts National Sports Meet",
      date: "2022-08-25",
      imgUrl: "https://example.com/images/news_30.jpg",
      description:
        "Athletes from across the country gather to compete in various events.",
      category: "sports",
    },
  ];

  const trendingExams = [
    "GRE",
    "GMAT",
    "SAT",
    "ACT",
    "IELTS",
    "TOEFL",
    "JEE",
    "NEET",
    "CAT",
    "GATE",
    "CLAT",
    "UPSC",
    "SSC",
    "IBPS",
    "RRB",
    "AWS",
    "CCNA",
    "CEH",
    "CISSP",
    "PMP",
    "CPA",
    "CFA",
  ];
  const trendingCollegeDegrees = [
    "BTech",
    "MTech",
    "BEE",
    "MEE",
    "BCE",
    "MCE",
    "BME",
    "MME",
    "BCA",
    "MCA",
    "BTech-CS",
    "MTech-CS",
    "BSE",
    "BBA",
    "MBA",
    "BCom",
    "MCom",
    "MBBS",
    "BDS",
    "BAMS",
  ];

  const blogCategories = [
    "Technology",
    "Financial Aid",
    "Education",
    "Wellness",
    "Study Tips",
    "Mental Health",
    "Online Learning",
    "Scholarships",
    "Career Advice",
    "College Life",
  ];
  const filterNames = [
    "All",
    "Most Popular",
    "Trending",
    "Highly Rated",
    "Last 7 Days",
    "This Month",
    "This Year",
  ];
  const topExamsIndia = [
    "JEE Advanced",
    "NEET",
    "UPSC CSE",
    "CAT",
    "GATE",
    "CLAT",
    "NIFT",
    "NID DAT",
    "XAT",
    "AIIMS PG"
  ];

  const getAllTags = (blogs) => {
    const tags = blogs.map((blog) => blog.tag);
    return [...new Set(tags)];
  };

  const tags = getAllTags(blogs);

  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
              Our Blogs
            </h1>
            <div className="hidden md:block">
              <img src="/Others/exam.png" alt="" className="h-[150px]" />
            </div>
          </div>
        </div>
      </div>

      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" h-full max-h-[calc(100vh-93px)] overflow-hidden overflow-y-auto pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <div className="bg-[var(--college-card-bg-color)] py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Filters</h2>
              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {filterNames.map((item, index) => (
                  <span key={index}>
                    <SmButton object={item} />
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[var(--college-card-bg-color)] mt-4 py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Exams</h2>
              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {topExamsIndia.map((item, index) => (
                  <span key={index}>
                    <SmButton object={'#'+item} />
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-[var(--college-card-bg-color)] mt-4 py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Tags</h2>
              <div className=" flex flex-wrap gap-1 mt-3 px-2">
                {blogCategories.map((item, index) => (
                  <span key={index}>
                    <SmButton object={item} />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className=" w-full pt-3 md:w-[75%]">
            <SearchDropdown items={indianColleges} />
            <div className="flex gap-2 text-xs font-semibold text-[var(--active-color)] mt-1 px-2 ">
              {tags.map((item, index) => (
                <button key={index} className="hover:underline">
                  {item}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2  gap-6  mt-3">
              {blogs.slice(0, 4).map((item, index) => (
                <BlogListingCard key={index} object={item} />
              ))}
            </div>
            <RenderPagination />
          </div>
        </div>
        <div className="py-4 flex flex-col md:flex-row items-center justify-between my-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <div>
            <h3 className="text-lg font-semibold">
              JEE Main 2024 Rank Predictor
            </h3>
            <p className="text-sm text-[var(--muted-color)]">
              Predict your JEE Main 2024 Rank based on JEE Main Percentile by
              using JEE Main 2024 Rank Predictor.
            </p>
          </div>
          <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
            Predict Now
          </button>
        </div>
      </div>
      <div className="bg-[var(--ask-question-bg-color)] relative py-1 mt-4">
        <div className="both-side-padding py-10 md:pt-5 md:py-0 !container mx-auto flex justify-between items-center">
          <div>
            <p className="text-[var(--active-color)] text-sm">
              Ask us and get personalized response free of cost.
            </p>
            <p className="text-md font-bold ">
              Still have questions about B Tech?
            </p>
            <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
              Ask a Question
            </button>
          </div>
          <div className=" hidden md:block relative">
            <img
              src="/course-page/question-r.png"
              alt="question"
              className="h-[250px] -mb-[22px] object-contain"
            />
            <img
              src="/course-page/question-b.png"
              alt=""
              className=" absolute w-full h-[200px] -bottom-1 right-[150%]"
            />
          </div>
        </div>
        <img
          src="/course-page/Blob-l.png"
          alt=""
          className=" absolute top-3 h-[250px]"
        />
      </div>
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 className="text-lg mb-5 font-raleway font-bold">
          <span className="border-b-2 border-black">College</span> Related News
        </h2>
        <News object={collegeNews} />
      </div>

      <div className="both-side-padding mt-3 mb-5 !container mx-auto">
        <div className="flex mb-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses object={trendingCollegeDegrees} />
          </div>
          <div className="w-full order-1 border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingExams object={trendingExams} />
          </div>
        </div>
        <CommentForm />
      </div>
      <div className="both-side-padding mb-5 !container mx-auto">
        <div className="py-3 mt-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <h2 className="text-lg mb-5 font-raleway font-bold">
            <span className="border-b-2 border-black">FaQ&apos;S</span> About
            Blogs
          </h2>
          <MajorAccordion object={faQ} />
          <p className="text-center font-raleway mt-4 text-sm font-semibold text-[var(--muted-color)]">
            Did you get your answer?
            <span className="text-[var(--active-color)] cursor-pointer hover:border-b-2 border-[var(--active-color)] ">
              {" "}
              Know More
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
