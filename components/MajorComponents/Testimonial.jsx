import Marquee from "../ui/marquee";

function Testimonial() {
  const userTestimonials = [
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "John Doe",
      title: "Software Engineer at TechCorp",
      description:
        "This product has completely transformed the way I work. The features are intuitive, and the customer support is excellent. I highly recommend it to anyone looking for a productivity boost.",
    },
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Jane Smith",
      title: "Product Manager at InnovateX",
      description:
        "Using this product has significantly improved my team's efficiency. The design is clean, and the functionality exceeds expectations. Truly a game-changer.",
    },
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Samuel Green",
      title: "UX Designer at CreativeHub",
      description:
        "The intuitive design of this tool is what makes it stand out. As a designer, I appreciate how much thought has gone into the user experience. Highly recommended!",
    },
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Emily White",
      title: "Freelance Content Creator",
      description:
        "I rely on this product for my daily work, and it never disappoints. It's fast, reliable, and packed with features that make my life so much easier.",
    },
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Michael Brown",
      title: "CTO at FutureTech",
      description:
        "As a tech leader, I appreciate tools that combine simplicity with power. This product hits the mark perfectly and has become an essential part of our workflow.",
    },
    {
      image:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      name: "Sophia Wilson",
      title: "Marketing Specialist at BrightMedia",
      description:
        "This product has allowed me to streamline campaigns and deliver results faster. The performance and customer support are top-notch!",
    },
  ];

  const object = [
    "Admission",
    "Admission Process",
    "Admission Fees",
    "Admission Criteria",
  ];
  return (
    <>
      <h2 className="text-xl py-5 pt-10   font-bold">Our Testimonials</h2>
      <div className="flex  flex-col md:flex-row gap-10">
        <div className="md:w-[30%] w-full flex flex-wrap justify-around gap-5 md:gap-3 md:grid  md:grid-cols-2 ">
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer  items-center flex-col rounded-lg bg-[var(--medium-light-color)] aspect-square">
            <img src="/Testimonial/courses.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Courses</p>
          </div>
          <div className="flex p-3 justify-center  hover:shadow-lg cursor-pointer items-center flex-col rounded-lg bg-[var(--medium-light-color)] aspect-square">
            <img src="/Testimonial/exams.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Exams</p>
          </div>
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer text-center items-center flex-col rounded-lg bg-[var(--medium-light-color)] aspect-square">
            <img src="/Testimonial/study-materials.png" alt="" className="" />
            <p className="mt-2 text-[var(--muted-color)]">Study Materials</p>
          </div>
          <div className="flex p-3 justify-center hover:shadow-lg cursor-pointer items-center flex-col rounded-lg bg-[var(--medium-light-color)] aspect-square">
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
            className="rounded-lg  md:h-[350px] h-[200px] "
          >
            {userTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-4 bg-[var(--medium-light-color)] rounded-xl"
              >
                <p className="text-[var(--muted-color)] text-[15px]">
                  {testimonial.description}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <img
                    src={testimonial.image}
                    alt=""
                    className="h-10 w-10 rounded-full"
                  />
                  <h2 className="text-[var(--active-color)] text-md font-semibold">
                    {testimonial.title}
                  </h2>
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
