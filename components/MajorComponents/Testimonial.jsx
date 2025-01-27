import { MdOutlineDateRange } from "react-icons/md";
import Marquee from "../ui/marquee";
import { IoTimerOutline } from "react-icons/io5";

function Testimonial() {
  const userTestimonials = [
    {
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

  return (
    <>
      <h2 className="text-xl py-5 pt-10   font-bold">Our Testimonials</h2>
      <div className="flex mb-10  flex-col md:flex-row gap-10">
        <div className="md:w-[30%] w-full grid grid-cols-2 gap-5 ">
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer  items-center flex-col rounded-lg border aspect-square">
            <img src="/Testimonial/courses.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Courses</p>
          </div>
          <div className="flex p-3 justify-center  hover:shadow-lg cursor-pointer items-center flex-col rounded-lg border aspect-square">
            <img src="/Testimonial/exams.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Exams</p>
          </div>
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer text-center items-center flex-col rounded-lg border aspect-square">
            <img src="/Testimonial/study-materials.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Study Materials</p>
          </div>
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer items-center flex-col rounded-lg border aspect-square">
            <img src="/Testimonial/quiz.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Quiz</p>
          </div>
        </div>
        <div className="md:w-[70%] w-full">
          <h3 className=" uppercase font-raleway font-bold text-xl">
            What our student say
          </h3>
          <p className="text-[var(--muted-color)] mb-4 font-sans ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil alias
            quas velit voluptatum minus ab consequatur totam, quod autem
            adipisci rerum assumenda, facere, culpa suscipit.
          </p>
          <Marquee
            pauseOnHover
            vertical
            className="rounded-lg  md:h-[250px] h-[200px] "
          >
            {userTestimonials.map((testimonial, index) => (
              <div key={index} className="p-4 border rounded-xl">
                <p className="text-[var(--muted-color)] text-[15px]">
                  {testimonial.description}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <img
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
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </>
  );
}

export default Testimonial;
