import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import { IoTimerOutline } from "react-icons/io5";
import { MdOutlineDateRange } from "react-icons/md";
import Marquee from "../ui/marquee";

function Testimonial() {
  const userTestimonials = [
    {
      id: "1",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Aarav Sharma",
      title: "Applied to IIT Delhi",
      description:
        "This platform helped me shortlist the best colleges based on my scores and preferences. The detailed insights and reviews made my decision-making process so much easier. Highly recommended for aspiring students!",
      date: "2025-01-25",
      time: "09:30 AM",
    },
    {
      id: "2",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Meera Patel",
      title: "Admitted to IIM Bangalore",
      description:
        "I was overwhelmed with choices, but this website made everything simple. The comparison tool was a lifesaver, and the application tracking feature kept me on schedule. I wouldn’t have made it to IIM without this!",
      date: "2025-01-24",
      time: "11:45 AM",
    },
    {
      id: "3",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Rohan Gupta",
      title: "Applied to BITS Pilani",
      description:
        "The personalized recommendations I received were spot on. The platform even provided tips for writing a strong SOP, which helped me stand out. It’s a must-try for students aiming for top colleges.",
      date: "2025-01-23",
      time: "03:15 PM",
    },
    {
      id: "4",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Ananya Das",
      title: "Admitted to NID Ahmedabad",
      description:
        "I was unsure about my options for design colleges, but this website guided me at every step. The alumni testimonials and college rankings gave me the confidence to apply to NID.",
      date: "2025-01-22",
      time: "01:40 PM",
    },
    {
      id: "5",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Rahul Verma",
      title: "Shortlisted for Delhi University",
      description:
        "Thanks to this website, I discovered colleges I hadn’t even considered before. The financial aid and scholarship tips were extremely helpful for my family. I’m grateful for the guidance!",
      date: "2025-01-21",
      time: "06:20 PM",
    },
    {
      id: "6",
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Sneha Kulkarni",
      title: "Admitted to JNU",
      description:
        "The platform’s user-friendly interface and detailed college profiles made it easy to find the perfect fit. I especially loved the community Q&A feature, where I got answers from real students!",
      date: "2025-01-20",
      time: "08:10 AM",
    },
  ];
  

  function formatDate(date, toReadable = true) {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    if (toReadable) {
      const d = new Date(date);
      return `${d.getDate()} ${months[d.getMonth()]}`;
    } else {
      const [day, month, year] = date.split(" ");
      return `${year}-${(months.indexOf(month) + 1)
        .toString()
        .padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
  }

  const testimonialCategories = [
    {
      name: "Success",
      imgSrc: "success",
    },
    {
      name: "Achievements",
      imgSrc: "achivement",
    },
    {
      name: "Awards",
      imgSrc: "awads",
    },
    {
      name: "Reviews",
      imgSrc: "reviews",
    },
    {
      name: "Opportunities",
      imgSrc: "opportunities",
    },
    {
      name: "Guidance",
      imgSrc: "guidance",
    },
  ];

  return (
    <>
      <h2 data-aos='fade-right' className="text-xl py-5 pt-10   font-bold">Our Testimonials</h2>
      <div className="flex mb-10 flex-col md:flex-row gap-10">
        <div data-aos='fade-right' data-aos-delay='100' className="md:w-[35%] ">
          <div className=" w-full grid grid-cols-3 gap-4">
          {testimonialCategories.map((item, index) => 
            <Link href={`/reviews?category=${item.name}`} key={index} className="flex p-3  justify-center hover:shadow-lg cursor-pointer bg-white  items-center flex-col rounded-lg border aspect-square">
              <img loading="lazy" src={`/Testimonial/${item.imgSrc}.png`} alt={item.name} className=" h-10" />
              <p className="mt-2 text-[var(--muted-color)] text-sm ">{item.name}</p>
            </Link>
          )}
          </div>
        
        </div>
        <div data-aos='fade-left' className="flex-1 w-full">
          {/* <h3 data-aos ='fade-up' className=" uppercase font-raleway mb-3 font-bold text-xl">
            What our student say
          </h3> */}
          <Marquee
            pauseOnHover
            vertical
            className="rounded-lg border  border-white md:h-[258px] h-[200px] "
            data-aos ='fade-up' data-aos-delay='100'
          >
            {userTestimonials.map((testimonial, index) => (
              <Link href={`/reviews?id=${testimonial.id+'-'+formatString(testimonial.title)}`} key={index} className="p-4 border bg-white rounded-xl">
                <p className="text-[var(--muted-color)] text-[15px]">
                  {testimonial.description}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <img loading="lazy"
                    src="/Logo/user.png"
                    alt="user"
                    className="h-10 w-10 border p-1 rounded-full"
                  />
                  <div>
                    <h2 className="text-[var(--active-color)] text-md font-semibold">
                      {testimonial.title}
                    </h2>
                    <p className="text-xs text-[var(--active-color)] flex justify-between items-center  mt-1">
                      <span className="flex items-center gap-1">
                        <IoTimerOutline />
                        {testimonial.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MdOutlineDateRange />
                        {formatDate(testimonial.date)}
                      </span>
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </Marquee>
          <div className="flex justify-end  ">
            <Link
              href={`/reviews`}
              className="flex mt-1  items-center justify-center gap-1 text-sm  text-[var(--active-color)] hover:underline font-semibold underline-[var(--active-color)] transition-all duration-200 ease-in-out"
            >
              View All
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonial;
