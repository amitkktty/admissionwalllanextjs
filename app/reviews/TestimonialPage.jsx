'use client';
import dynamic from 'next/dynamic';

// Dynamically import MajorPagination
const MajorPagination = dynamic(() => import("@/components/MajorPagination"));

// Regular imports for other modules
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatString } from "../helperFuncions";






const testimonials = [
  {
    id: 41,
    name: "Priya Verma",
    img: "https://randomuser.me/api/portraits/women/29.jpg",
    title: "Product Manager",
    topic: "Shiv Nadar University",
    category: "Management",
    rating: 4.8,
    desc: `<h3>Great Product Management Program</h3><p>The product management program at Shiv Nadar University helped me develop a solid foundation in market analysis, business strategies, and customer-centric development.</p><p>The exposure to real-life product challenges and company internships prepared me for a successful career.</p>`,
  },
  {
    id: 42,
    name: "Vikrant Yadav",
    img: "https://randomuser.me/api/portraits/men/30.jpg",
    title: "Data Scientist",
    topic: "University of Delhi",
    category: "Technology",
    rating: 4.9,
    desc: `<h3>Excellent Data Science Curriculum</h3><p>The Data Science program at the University of Delhi gave me hands-on experience with machine learning, AI, and data visualization. The project-based learning approach helped me work on real-world problems.</p><p>The faculty were highly supportive and knowledgeable, providing in-depth insights into data-driven decision-making.</p>`,
  },
  {
    id: 43,
    name: "Neelam Gupta",
    img: "https://randomuser.me/api/portraits/women/30.jpg",
    title: "Marketing Strategist",
    topic: "IIM Ahmedabad",
    category: "Business",
    rating: 5,
    desc: `<h3>Top-Notch Business Education</h3><p>IIM Ahmedabad's marketing strategy program helped me develop an analytical and data-driven approach to marketing. The rigorous case studies and market research projects enriched my learning.</p><p>The faculty were exceptional, and the alumni network opened many doors for my career in marketing.</p>`,
  },
  {
    id: 44,
    name: "Ravi Shankar",
    img: "https://randomuser.me/api/portraits/men/31.jpg",
    title: "Electrical Engineer",
    topic: "IIT Madras",
    category: "Engineering",
    rating: 5,
    desc: `<h3>World-Class Engineering Education</h3><p>IIT Madras provided an exceptional electrical engineering program. The combination of theory and hands-on projects in circuits, power systems, and renewable energy was highly beneficial.</p><p>The faculty and resources at IIT Madras are second to none, and I had the opportunity to work on cutting-edge research projects.</p>`,
  },
  {
    id: 45,
    name: "Pooja Singh",
    img: "https://randomuser.me/api/portraits/women/31.jpg",
    title: "Supply Chain Analyst",
    topic: "XLRI Jamshedpur",
    category: "Management",
    rating: 4.7,
    desc: `<h3>Comprehensive Supply Chain Management Program</h3><p>XLRI Jamshedpur's supply chain management program helped me gain deep insights into logistics, procurement, and operations. The balance of theory and real-world case studies made it extremely relevant to the current industry trends.</p><p>The program also gave me the chance to interact with industry experts and attend seminars that broadened my perspective.</p>`,
  },
  {
    id: 46,
    name: "Karthik Reddy",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    title: "Web Developer",
    topic: "VIT Vellore",
    category: "Technology",
    rating: 4.6,
    desc: `<h3>Strong Web Development Focus</h3><p>The web development program at VIT Vellore was fantastic. The faculty made sure we learned both frontend and backend technologies, and the curriculum kept up with the latest web trends.</p><p>The project-based learning allowed me to develop full-stack applications that boosted my job readiness.</p>`,
  },
  {
    id: 47,
    name: "Divya Mehra",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
    title: "Business Analyst",
    topic: "Tata Institute of Social Sciences",
    category: "Management",
    rating: 4.8,
    desc: `<h3>Exceptional Business Analysis Education</h3><p>TISS's business analysis program gave me the analytical skills and tools to assess market trends, consumer behavior, and business operations effectively. The hands-on projects were invaluable in helping me apply my learning.</p><p>The program's emphasis on practical problem-solving set it apart from other courses in the field.</p>`,
  },
  {
    id: 48,
    name: "Amit Shah",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
    title: "Software Engineer",
    topic: "Bennett University",
    category: "Technology",
    rating: 4.7,
    desc: `<h3>Fantastic Software Engineering Program</h3><p>Bennett University's software engineering program is one of the best in the country. The courses on data structures, algorithms, and system design helped me land a great job in the tech industry.</p><p>The supportive faculty and exposure to industry tools and practices made this program a great experience.</p>`,
  },
  {
    id: 49,
    name: "Shalini Prakash",
    img: "https://randomuser.me/api/portraits/women/33.jpg",
    title: "Legal Advisor",
    topic: "National Law University",
    category: "Law",
    rating: 5,
    desc: `<h3>Exceptional Legal Education</h3><p>National Law University gave me an incredible foundation in law. The professors were highly experienced and guided us through various facets of the legal world, including corporate law, criminal law, and human rights.</p><p>The program offered a combination of rigorous academic coursework and practical exposure through internships.</p>`,
  },
  {
    id: 50,
    name: "Ankur Jain",
    img: "https://randomuser.me/api/portraits/men/34.jpg",
    title: "Investment Banker",
    topic: "Indian Institute of Management Bangalore",
    category: "Finance",
    rating: 4.9,
    desc: `<h3>World-Class Finance Program</h3><p>The finance program at IIM Bangalore was amazing. The curriculum covered a wide range of topics, from financial modeling to corporate strategy, which prepared me for a successful career in investment banking.</p><p>The exposure to case studies and real-world financial problems helped me develop strong analytical and problem-solving skills.</p>`,
  },
  {
    id: 51,
    name: "Kavita Joshi",
    img: "https://randomuser.me/api/portraits/women/34.jpg",
    title: "Biotechnologist",
    topic: "BHU Varanasi",
    category: "Science",
    rating: 5,
    desc: `<h3>Leading Biotechnology Program</h3><p>The biotechnology program at BHU Varanasi was rigorous and focused on emerging biotech innovations. The combination of research and practical learning made it an excellent choice for my career.</p><p>The university's research labs and faculty supported me in pursuing my passion for biotechnological advancements.</p>`,
  },
  {
    id: 52,
    name: "Ritesh Kumar",
    img: "https://randomuser.me/api/portraits/men/35.jpg",
    title: "Mobile App Developer",
    topic: "UPES Dehradun",
    category: "Technology",
    rating: 4.6,
    desc: `<h3>Mobile App Development Focus</h3><p>UPES Dehradun's program in mobile app development was a great experience. I learned the fundamentals of app design, development, and testing. The course included practical projects that prepared me for the job market.</p><p>The faculty’s industry experience helped us stay updated on the latest trends in mobile development.</p>`,
  },
  {
    id: 53,
    name: "Neha Gupta",
    img: "https://randomuser.me/api/portraits/women/35.jpg",
    title: "Content Strategist",
    topic: "JMI New Delhi",
    category: "Media",
    rating: 4.8,
    desc: `<h3>In-Depth Content Strategy Program</h3><p>The content strategy program at JMI helped me develop a deep understanding of digital marketing, content creation, and analytics. I was able to work on multiple real-life campaigns, which sharpened my skills.</p><p>The university's media and communication department was very supportive, offering guidance at every step of my journey.</p>`,
  },
  {
    id: 54,
    name: "Arvind Choudhary",
    img: "https://randomuser.me/api/portraits/men/36.jpg",
    title: "Digital Marketing Expert",
    topic: "MDI Gurgaon",
    category: "Marketing",
    rating: 4.9,
    desc: `<h3>Great Digital Marketing Program</h3><p>The digital marketing program at MDI Gurgaon covered SEO, SEM, content marketing, and social media strategies. It prepared me to excel in the digital marketing industry.</p><p>The program was hands-on and included live industry projects that enhanced my skills and employability.</p>`,
  },
  {
    id: 55,
    name: "Sandeep Yadav",
    img: "https://randomuser.me/api/portraits/men/37.jpg",
    title: "Mechanical Engineer",
    topic: "NIT Warangal",
    category: "Engineering",
    rating: 4.7,
    desc: `<h3>Comprehensive Engineering Education</h3><p>NIT Warangal’s mechanical engineering program is well-structured and includes a perfect mix of theory and practical training. I developed essential skills in mechanics, thermodynamics, and design that helped me build a solid engineering career.</p><p>The hands-on experience with labs and projects was one of the highlights of the program.</p>`,
  },
  {
    id: 56,
    name: "Seema Yadav",
    img: "https://randomuser.me/api/portraits/women/36.jpg",
    title: "Clinical Psychologist",
    topic: "University of Mumbai",
    category: "Psychology",
    rating: 5,
    desc: `<h3>Leading Psychology Program</h3><p>The clinical psychology program at the University of Mumbai helped me understand human behavior and mental health deeply. The faculty guided us through real-world case studies and provided practical therapy sessions.</p><p>The exposure to fieldwork made it an enriching program for my career in clinical psychology.</p>`,
  },
  {
    id: 57,
    name: "Amit Bansal",
    img: "https://randomuser.me/api/portraits/men/38.jpg",
    title: "Social Worker",
    topic: "Jamia Millia Islamia",
    category: "Social Sciences",
    rating: 4.6,
    desc: `<h3>Impactful Social Work Program</h3><p>Jamia Millia Islamia’s social work program helped me make a real difference in society. The curriculum is well-rounded and focuses on key social issues, policy-making, and community development.</p><p>The university offers great opportunities for fieldwork and internships, giving students exposure to the real world.</p>`,
  },
  {
    id: 58,
    name: "Vikash Kumar",
    img: "https://randomuser.me/api/portraits/men/39.jpg",
    title: "Machine Learning Engineer",
    topic: "IIT Delhi",
    category: "Artificial Intelligence",
    rating: 4.8,
    desc: `<h3>Innovative Machine Learning Program</h3><p>The machine learning program at IIT Delhi is highly specialized, with an emphasis on neural networks, natural language processing, and deep learning. The research opportunities were a highlight of the program.</p><p>The hands-on projects, combined with the strong academic foundation, helped me secure a top job in AI.</p>`,
  },
  {
    id: 59,
    name: "Swati Mehta",
    img: "https://randomuser.me/api/portraits/women/37.jpg",
    title: "Operations Manager",
    topic: "IMT Ghaziabad",
    category: "Management",
    rating: 5,
    desc: `<h3>Practical Operations Management Program</h3><p>IMT Ghaziabad’s operations management program taught me to solve complex problems related to supply chains, inventory, and logistics. The program's hands-on approach helped me develop real-world skills that are highly valued in the industry.</p><p>The faculty's industry connections and mentorship were crucial in helping me navigate my career.</p>`,
  },
  {
    id: 60,
    name: "Ajay Patel",
    img: "https://randomuser.me/api/portraits/men/40.jpg",
    title: "Blockchain Developer",
    topic: "SVKM's NMIMS",
    category: "Technology",
    rating: 4.7,
    desc: `<h3>Blockchain Technology Focus</h3><p>NMIMS's blockchain technology program helped me gain a deep understanding of distributed ledgers, smart contracts, and cryptography. The curriculum was up-to-date with industry trends, which allowed me to work on blockchain projects during my studies.</p><p>The program's strong industry connections helped me network and land a great job in the blockchain space.</p>`,
  },
  {
    id: 21,
    name: "Tanvi Bhatt",
    img: "https://randomuser.me/api/portraits/women/19.jpg",
    title: "Web Developer",
    topic: "Pune University",
    category: "Technology",
    rating: 4.6,
    desc: `<h3>Great Curriculum for Web Development</h3><p>Pune University provides an amazing curriculum for web development. The practical assignments and projects really helped me build a strong foundation.</p><p>The focus on modern web technologies made it a great choice for anyone looking to enter the tech field.</p>`,
  },
  {
    id: 22,
    name: "Vivek Malhotra",
    img: "https://randomuser.me/api/portraits/men/20.jpg",
    title: "Civil Engineer",
    topic: "LPU Punjab",
    category: "Engineering",
    rating: 4.7,
    desc: `<h3>Strong Engineering Programs</h3><p>LPU Punjab offers some of the best engineering courses in the country. The professors are extremely knowledgeable and supportive.</p><p>The hands-on projects and real-world case studies made it a practical learning experience.</p>`,
  },
  {
    id: 23,
    name: "Karan Singh",
    img: "https://randomuser.me/api/portraits/men/21.jpg",
    title: "Mechanical Engineer",
    topic: "Punjab Engineering College",
    category: "Engineering",
    rating: 4.8,
    desc: `<h3>Top-Notch Engineering Education</h3><p>The Mechanical Engineering department at Punjab Engineering College is outstanding. The focus on innovation and design was key to my career.</p><p>The faculty helped me develop a deep understanding of core engineering principles.</p>`,
  },
  {
    id: 24,
    name: "Maya Patel",
    img: "https://randomuser.me/api/portraits/women/20.jpg",
    title: "Healthcare Administrator",
    topic: "Tata Institute of Social Sciences",
    category: "Healthcare",
    rating: 5,
    desc: `<h3>Highly Effective Healthcare Program</h3><p>TISS's healthcare administration program helped me gain deep insights into the medical industry. The interdisciplinary approach made the curriculum well-rounded.</p><p>The opportunity to collaborate with health professionals prepared me for the complexities of healthcare management.</p>`,
  },
  {
    id: 25,
    name: "Sahil Kumar",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    title: "Blockchain Developer",
    topic: "Amity University",
    category: "Technology",
    rating: 4.7,
    desc: `<h3>Blockchain and Cryptocurrency Focus</h3><p>Amity University's program on blockchain technology is fantastic. It covered everything from the basics to more advanced topics in cryptocurrency.</p><p>The industry-focused learning made it easy for me to transition into a blockchain development role.</p>`,
  },
  {
    id: 26,
    name: "Jaya Rani",
    img: "https://randomuser.me/api/portraits/women/21.jpg",
    title: "Research Scientist",
    topic: "University of Hyderabad",
    category: "Science",
    rating: 4.8,
    desc: `<h3>Excellent Research Environment</h3><p>University of Hyderabad offers a great environment for research in life sciences. The lab facilities and faculty support were exceptional during my studies.</p><p>The focus on independent research projects allowed me to build my own niche in the scientific community.</p>`,
  },
  {
    id: 27,
    name: "Gaurav Kapoor",
    img: "https://randomuser.me/api/portraits/men/23.jpg",
    title: "AI Engineer",
    topic: "IIT Kanpur",
    category: "Artificial Intelligence",
    rating: 5,
    desc: `<h3>Leading AI Education</h3><p>IIT Kanpur is a leader in AI education. The curriculum was aligned with current industry trends, and I had opportunities to work on cutting-edge projects.</p><p>The exposure to various AI technologies and frameworks prepared me well for my career in the field.</p>`,
  },
  {
    id: 28,
    name: "Simran Saini",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
    title: "Financial Consultant",
    topic: "Narsee Monjee Institute of Management Studies",
    category: "Finance",
    rating: 4.9,
    desc: `<h3>Exceptional Financial Education</h3><p>The finance program at NMIMS helped me build a strong foundation in financial consulting. The professors were extremely supportive and provided real-world examples.</p><p>The rigorous coursework and case studies prepared me to solve complex financial challenges.</p>`,
  },
  {
    id: 29,
    name: "Rajeev Kumar",
    img: "https://randomuser.me/api/portraits/men/24.jpg",
    title: "Robotics Engineer",
    topic: "BITS Goa",
    category: "Engineering",
    rating: 5,
    desc: `<h3>Excellent Robotics Program</h3><p>BITS Goa offers an incredible robotics program. The curriculum combined theory with hands-on projects, and the faculty was top-tier.</p><p>The university's focus on innovation and its collaborative approach with tech companies helped me secure my dream job in robotics.</p>`,
  },
  {
    id: 30,
    name: "Anjali Tiwari",
    img: "https://randomuser.me/api/portraits/women/23.jpg",
    title: "Architect",
    topic: "CEPT University",
    category: "Design",
    rating: 4.8,
    desc: `<h3>Innovative Architecture Program</h3><p>CEPT University's architecture program provided me with a solid foundation in design and construction. The focus on sustainability and urban planning was particularly valuable.</p><p>The exposure to different architectural styles and global projects prepared me for an international career.</p>`,
  },
  {
    id: 31,
    name: "Nikhil Jain",
    img: "https://randomuser.me/api/portraits/men/25.jpg",
    title: "Chemist",
    topic: "IIT Roorkee",
    category: "Science",
    rating: 4.6,
    desc: `<h3>Great Chemistry Research</h3><p>IIT Roorkee has one of the best chemistry departments in India. The faculty encouraged us to engage in research and innovation, which greatly enhanced my career.</p><p>The state-of-the-art labs and research centers made my learning experience truly enriching.</p>`,
  },
  {
    id: 32,
    name: "Manisha Deshmukh",
    img: "https://randomuser.me/api/portraits/women/24.jpg",
    title: "HR Director",
    topic: "Symbiosis Pune",
    category: "Management",
    rating: 5,
    desc: `<h3>Great Networking Opportunities</h3><p>Symbiosis Pune's HR program gave me a great foundation in human resources management. The internships and live projects helped me develop practical HR skills.</p><p>The alumni network and industry collaborations were invaluable for my career.</p>`,
  },
  {
    id: 33,
    name: "Abhishek Agarwal",
    img: "https://randomuser.me/api/portraits/men/26.jpg",
    title: "Sustainability Expert",
    topic: "Ashoka University",
    category: "Environmental Science",
    rating: 4.9,
    desc: `<h3>Focused on Sustainability</h3><p>Ashoka University has an amazing sustainability program that focuses on environmental issues and solutions. The multidisciplinary approach was key to understanding the complexities of global sustainability.</p><p>The university's emphasis on research and fieldwork made it a highly enriching experience.</p>`,
  },
  {
    id: 34,
    name: "Ritu Raj",
    img: "https://randomuser.me/api/portraits/women/25.jpg",
    title: "Product Designer",
    topic: "IDC Mumbai",
    category: "Design",
    rating: 4.7,
    desc: `<h3>Creative Design Program</h3><p>IDC Mumbai's design program is perfect for anyone looking to enter the product design field. The focus on human-centered design helped me develop strong problem-solving skills.</p><p>The creative freedom I had during the program prepared me for real-world challenges in product design.</p>`,
  },
  {
    id: 35,
    name: "Pratiksha Jain",
    img: "https://randomuser.me/api/portraits/women/26.jpg",
    title: "Software Engineer",
    topic: "University of Delhi",
    category: "Technology",
    rating: 4.6,
    desc: `<h3>Well-Rounded Education</h3><p>The University of Delhi offers a great computer science program with a strong theoretical foundation and plenty of opportunities for practical experience.</p><p>The exposure to industry practices and internships helped me land my first job as a software engineer.</p>`,
  },
  {
    id: 36,
    name: "Raghav Mehta",
    img: "https://randomuser.me/api/portraits/men/27.jpg",
    title: "AI Researcher",
    topic: "IIT Kharagpur",
    category: "Artificial Intelligence",
    rating: 5,
    desc: `<h3>Leaders in AI Research</h3><p>IIT Kharagpur is one of the top institutions for AI research. The work I did there with renowned professors helped me develop a solid career in AI.</p><p>The emphasis on advanced AI topics such as neural networks and natural language processing was particularly helpful.</p>`,
  },
  {
    id: 37,
    name: "Aditi Sharma",
    img: "https://randomuser.me/api/portraits/women/27.jpg",
    title: "Business Consultant",
    topic: "Xavier Labour Relations Institute",
    category: "Management",
    rating: 4.7,
    desc: `<h3>Excellent Business Program</h3><p>XLRI Jamshedpur provided me with an outstanding education in business consulting. The case studies, exposure to real-world scenarios, and world-class faculty helped me hone my skills.</p><p>It was an ideal institution for anyone wanting to pursue a career in business consulting.</p>`,
  },
  {
    id: 38,
    name: "Sandeep Singh",
    img: "https://randomuser.me/api/portraits/men/28.jpg",
    title: "Cybersecurity Specialist",
    topic: "Kalinga Institute of Industrial Technology",
    category: "Cybersecurity",
    rating: 5,
    desc: `<h3>Advanced Cybersecurity Curriculum</h3><p>KIIT offers a comprehensive cybersecurity program that covers everything from network security to cryptography and ethical hacking. It gave me the skills needed for a successful career in the cybersecurity industry.</p><p>The industry-oriented approach made the program incredibly practical.</p>`,
  },
  {
    id: 39,
    name: "Vandana Soni",
    img: "https://randomuser.me/api/portraits/women/28.jpg",
    title: "Clinical Researcher",
    topic: "Jamia Millia Islamia",
    category: "Medical",
    rating: 4.9,
    desc: `<h3>Top Clinical Research Program</h3><p>Jamia Millia Islamia provided an outstanding program in clinical research. The faculty were extremely supportive, and the hands-on research projects were very impactful.</p><p>The university’s strong ties with hospitals and research centers helped me gain valuable industry insights.</p>`,
  },
  {
    id: 40,
    name: "Shivendra Dubey",
    img: "https://randomuser.me/api/portraits/men/29.jpg",
    title: "UI/UX Designer",
    topic: "MIT Chennai",
    category: "Design",
    rating: 4.7,
    desc: `<h3>Creative Design Experience</h3><p>The UI/UX design program at MIT Chennai provided great exposure to design principles, user research, and practical design challenges.</p><p>The collaborative learning environment and project-based approach helped me develop real-world skills in UI/UX design.</p>`,
  },
  {
    id: 1,
    name: "Aarav Sharma",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
    title: "Software Engineer",
    topic: "IIT Bombay",
    category: "Engineering",
    rating: 5,
    desc: `<h3>Amazing Learning Experience</h3><p>The faculty at IIT Bombay is top-notch. The courses are well-structured and industry-relevant. Highly recommend it!</p><p>Moreover, the campus is vibrant, offering plenty of extracurricular activities and research opportunities that really enhanced my overall learning.</p>`,
  },
  {
    id: 2,
    name: "Priya Verma",
    img: "https://randomuser.me/api/portraits/women/2.jpg",
    title: "Data Scientist",
    topic: "IIM Bangalore",
    category: "Management",
    rating: 4.8,
    desc: `<h3>Best Decision of My Life</h3><p>Joining IIM Bangalore was a game-changer. The networking opportunities and quality of education exceeded my expectations.</p><p>The diverse student body and exposure to global business practices were critical in shaping my career path.</p>`,
  },
  {
    id: 3,
    name: "Rohan Patel",
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    title: "Product Manager",
    topic: "Delhi University",
    category: "Business",
    rating: 4.5,
    desc: `<h3>Great Campus & Faculty</h3><p>The curriculum is diverse and the professors are very supportive. Delhi University provides an excellent environment for learning.</p><p>In addition to academics, the university has a rich cultural environment, with numerous clubs and events that foster creativity and collaboration.</p>`,
  },
  {
    id: 4,
    name: "Sneha Kapoor",
    img: "https://randomuser.me/api/portraits/women/4.jpg",
    title: "Marketing Specialist",
    topic: "BITS Pilani",
    category: "Marketing",
    rating: 4.7,
    desc: `<h3>Hands-On Learning</h3><p>BITS Pilani offers an amazing blend of theory and practical learning. The exposure here helped me grow tremendously.</p><p>It's a great place to build a strong network, with plenty of opportunities to collaborate with industry professionals.</p>`,
  },
  {
    id: 5,
    name: "Aditya Rao",
    img: "https://randomuser.me/api/portraits/men/5.jpg",
    title: "AI Researcher",
    topic: "IIIT Hyderabad",
    category: "Artificial Intelligence",
    rating: 5,
    desc: `<h3>Top-Tier AI Research</h3><p>IIIT Hyderabad is one of the best places for AI and machine learning. The research opportunities are fantastic!</p><p>The cutting-edge labs and the university’s collaborations with global tech companies offer invaluable exposure to real-world applications.</p>`,
  },
  {
    id: 6,
    name: "Meera Nair",
    img: "https://randomuser.me/api/portraits/women/6.jpg",
    title: "UX Designer",
    topic: "NID Ahmedabad",
    category: "Design",
    rating: 4.6,
    desc: `<h3>Creativity at its Best</h3><p>NID Ahmedabad has a fantastic curriculum for design. The projects helped me build a strong portfolio.</p><p>The focus on user-centered design and real-world client work made my experience there incredibly valuable.</p>`,
  },
  {
    id: 7,
    name: "Rajesh Kumar",
    img: "https://randomuser.me/api/portraits/men/7.jpg",
    title: "Mechanical Engineer",
    topic: "IIT Madras",
    category: "Engineering",
    rating: 4.9,
    desc: `<h3>Practical Learning Approach</h3><p>IIT Madras provides a great balance of theoretical and hands-on learning. The labs are amazing!</p><p>The exposure to real-world engineering challenges and the state-of-the-art facilities greatly enhanced my technical expertise.</p>`,
  },
  {
    id: 8,
    name: "Ananya Das",
    img: "https://randomuser.me/api/portraits/women/8.jpg",
    title: "Doctor",
    topic: "AIIMS Delhi",
    category: "Medical",
    rating: 5,
    desc: `<h3>Top Medical College</h3><p>AIIMS Delhi is the best place for medical studies in India. The faculty and practical exposure are unmatched.</p><p>The hospital experiences and diverse case studies are second to none, providing a solid foundation for my medical career.</p>`,
  },
  {
    id: 9,
    name: "Vikram Sen",
    img: "https://randomuser.me/api/portraits/men/9.jpg",
    title: "Cybersecurity Expert",
    topic: "IIIT Bangalore",
    category: "Cybersecurity",
    rating: 4.8,
    desc: `<h3>Great for Cybersecurity</h3><p>IIIT Bangalore's cybersecurity courses are industry-focused and cutting-edge. Highly recommended!</p><p>The hands-on training and practical exposure helped me understand the real-world challenges in cybersecurity.</p>`,
  },
  {
    id: 10,
    name: "Sanya Mehta",
    img: "https://randomuser.me/api/portraits/women/10.jpg",
    title: "Entrepreneur",
    topic: "ISB Hyderabad",
    category: "Business",
    rating: 4.7,
    desc: `<h3>Perfect for Entrepreneurs</h3><p>ISB Hyderabad's courses helped me develop a strong business mindset and network with industry leaders.</p><p>The mentorship from top-tier professionals and access to venture capital networks accelerated my entrepreneurial journey.</p>`,
  },
  {
    id: 11,
    name: "Nikhil Desai",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
    title: "Civil Engineer",
    topic: "IIT Delhi",
    category: "Engineering",
    rating: 4.6,
    desc: `<h3>Excellent Infrastructure</h3><p>IIT Delhi provides an incredible mix of academic rigor and practical exposure. The infrastructure here is second to none!</p><p>The exposure to various engineering disciplines and industry projects made my education incredibly holistic.</p>`,
  },
  {
    id: 12,
    name: "Neha Kapoor",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
    title: "Financial Analyst",
    topic: "IIM Ahmedabad",
    category: "Finance",
    rating: 5,
    desc: `<h3>Highly Rewarding Experience</h3><p>The opportunities I had at IIM Ahmedabad in the finance sector were unmatched. The professors are world-class, and the campus provides everything you need to succeed.</p><p>The curriculum prepared me for the challenges of the industry, and the alumni network helped me secure amazing job opportunities.</p>`,
  },
  {
    id: 13,
    name: "Amit Mehta",
    img: "https://randomuser.me/api/portraits/men/13.jpg",
    title: "Software Architect",
    topic: "IIIT Delhi",
    category: "Computer Science",
    rating: 5,
    desc: `<h3>Best in Tech</h3><p>IIIT Delhi has the best computer science department in India. Their research initiatives and tech incubators really helped me grow as a professional.</p><p>The exposure to the latest technologies and collaboration with industry leaders opened up numerous career avenues for me.</p>`,
  },
  {
    id: 14,
    name: "Kriti Agarwal",
    img: "https://randomuser.me/api/portraits/women/14.jpg",
    title: "HR Manager",
    topic: "XLRI Jamshedpur",
    category: "Management",
    rating: 4.9,
    desc: `<h3>World-Class HR Education</h3><p>XLRI Jamshedpur offers exceptional HR programs. The case studies, peer interactions, and real-life applications helped me understand human resources from a practical perspective.</p><p>The faculty and industry connections are phenomenal, making it a great choice for any HR professional.</p>`,
  },
  {
    id: 15,
    name: "Ravi Kumar",
    img: "https://randomuser.me/api/portraits/men/15.jpg",
    title: "Software Developer",
    topic: "Bangalore University",
    category: "Technology",
    rating: 4.7,
    desc: `<h3>Innovative Learning Approach</h3><p>Bangalore University provides an amazing tech curriculum. The hands-on learning experience has been critical in my career.</p><p>The opportunity to work on live projects with global clients made my learning experience truly international.</p>`,
  },
  {
    id: 16,
    name: "Rani Yadav",
    img: "https://randomuser.me/api/portraits/women/16.jpg",
    title: "Economist",
    topic: "JNU Delhi",
    category: "Social Sciences",
    rating: 5,
    desc: `<h3>Transformational Education</h3><p>JNU Delhi is one of the top universities for social sciences. The critical thinking and research-oriented approach molded my career in ways I could never have imagined.</p><p>The learning environment is extremely collaborative and intellectually stimulating.</p>`,
  },
  {
    id: 17,
    name: "Vishal Gupta",
    img: "https://randomuser.me/api/portraits/men/17.jpg",
    title: "Blockchain Developer",
    topic: "MIT Pune",
    category: "Technology",
    rating: 5,
    desc: `<h3>Excellent Blockchain Program</h3><p>MIT Pune's blockchain program is ahead of the curve. The curriculum covers everything from the basics to advanced cryptography and decentralized applications.</p><p>The hands-on projects helped me create a solid portfolio and land a great job in the blockchain space.</p>`,
  },
  {
    id: 18,
    name: "Shreya Gupta",
    img: "https://randomuser.me/api/portraits/women/17.jpg",
    title: "Clinical Psychologist",
    topic: "TISS Mumbai",
    category: "Psychology",
    rating: 4.8,
    desc: `<h3>Comprehensive Psychology Program</h3><p>TISS Mumbai offers a rigorous and comprehensive program in psychology. The diverse fieldwork opportunities were invaluable in shaping my career as a clinical psychologist.</p><p>The faculty's expertise and support helped me gain real-world insights into the profession.</p>`,
  },
  {
    id: 19,
    name: "Sandeep Kumar",
    img: "https://randomuser.me/api/portraits/men/18.jpg",
    title: "Network Engineer",
    topic: "VIT Vellore",
    category: "Engineering",
    rating: 4.7,
    desc: `<h3>Well-Rounded Engineering Education</h3><p>VIT Vellore has an excellent engineering program with a strong focus on practical skills. The campus infrastructure and industry collaborations made my experience worthwhile.</p><p>The hands-on labs and internships helped me understand the real-world applications of network engineering.</p>`,
  },
  {
    id: 20,
    name: "Shivani Reddy",
    img: "https://randomuser.me/api/portraits/women/18.jpg",
    title: "Fashion Designer",
    topic: "NIFT Delhi",
    category: "Design",
    rating: 5,
    desc: `<h3>Creative Freedom</h3><p>NIFT Delhi provides students with the perfect environment to express their creativity. The programs helped me hone my design skills.</p><p>Collaborating with like-minded students and industry experts was crucial in developing my own unique design style.</p>`,
  },
  // Add more testimonials here following the same pattern
];




const TestimonialPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sIndex, setSIndex] = useState(0);
  const [eIndex, setEIndex] = useState(5);
  const [totalPage, setTotalPage] = useState(0);
  const [sortBy, setSortBy] = useState("rating");
  const [category, setCategory] = useState("All");

  // Extract categories
  const categories = useMemo(
    () => ["All", ...new Set(testimonials.map((t) => t.category))],
    []
  );

  // Filter & Sort Testimonials
  const filteredTestimonials = useMemo(() => {
    return testimonials
      .filter((t) => (category === "All" ? true : t.category === category))
      .filter(
        (t) =>
          t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.topic.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) =>
        sortBy === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)
      );
  }, [category, searchTerm, sortBy]);

  // Handle Page Change
  const handlePageChange = (page) => {
    const newStartIndex = page * 5 - 5;
    const newEndIndex = page * 5;
    setSIndex(newStartIndex);
    setEIndex(Math.min(newEndIndex, filteredTestimonials.length));
  };

  // Top Testimonials for Sidebar (Highest Rated)
  const topTestimonials = useMemo(() => {
    return [...testimonials]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);
  }, []);

  useEffect(() => {
    setTotalPage(Math.ceil(filteredTestimonials.length / 5));
  }, [filteredTestimonials]);

  // Highlight search term in text
  const highlightText = (text) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, "gi");
    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        <span key={index} className="bg-yellow-300">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <>
      <div className="both-side-padding mt-3 mb-5 !container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Main Content */}
        <main className="md:col-span-3">
          <div className="flex flex-col gap-2 md:flex-row justify-between items-center mb-4">
            <input
              type="text"
              placeholder="Search ..."
              className="border flex-1 px-3 py-2 h-[37px] rounded-md w-full md:w-1/3"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="border flex-1 md:flex-none px-3 py-2 rounded-md mt-2 md:mt-0"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              className="border flex-1 md:flex-none px-3 py-2 rounded-md mt-2 md:mt-0"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">Sort by Rating</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>

          {/* Testimonials List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredTestimonials.slice(sIndex, eIndex).map((t) => (
              <div key={t.id} className="bg-white relative hover:shadow-lg rounded-lg p-4 border">
                <div className="flex items-center space-x-4">
                  <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full" />
                  <div>
                    <Link href={`/news/author/${t.id + "-" + formatString(t.name)}`}>
                      <h3 className="font-semibold hover:underline">{highlightText(t.name)}</h3>
                    </Link>
                    <p className="text-sm text-gray-500">{highlightText(t.topic)}</p>
                    <p className="text-yellow-500 absolute top-2 right-2">⭐ {t.rating}/5</p>
                  </div>
                </div>
                <div
                  className="mt-2 prose-p:text-sm prose-h3:text-sm prose-h3:font-semibold"
                  dangerouslySetInnerHTML={{ __html: t.desc }}
                />
                <Link
                  href={`/news/${t.id + "-" + formatString(t.topic)}`}
                  className="float-end text-sm mt-1 hover:underline text-[var(--active-color)] font-semibold"
                >
                  Read More
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPage > 5 && (
            <div className="my-3">
              <MajorPagination totalPages={totalPage} onPageChange={handlePageChange} />
            </div>
          )}
        </main>

        {/* Sidebar */}
        <aside className="md:col-span-1 h-fit rounded-md bg-[var(--college-card-bg-color)] py-3 px-2">
          <h2 className="text-lg font-semibold mb-3">Top Reviews</h2>
          <ul>
            {topTestimonials.map((t) => (
              <li key={t.id} className="hover:shadow-md rounded-md">
                <Link
                  href={`/news/${t.id + "-" + formatString(t.topic)}`}
                  className="mb-1 rounded-md flex items-center bg-white gap-2 p-1 px-2 relative"
                >
                  <img className="w-14 h-14 rounded-sm" src={t.img} alt={t.name} />
                  <div>
                    <Link
                      href={`/news/author/${t.id + "-" + formatString(t.name)}`}
                      className="font-semibold hover:underline text-sm"
                    >
                      {t.name}
                    </Link>
                    <div
                      className="prose-p:text-xs prose-h3:hidden line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: t.desc }}
                    />
                    <p className="text-yellow-500 absolute top-1 right-1">⭐ {t.rating}/5</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
};

export default TestimonialPage;

