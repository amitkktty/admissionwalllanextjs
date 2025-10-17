import ListMap from "./ListMap";

const Confused = () => {
  const collegeCounselingTopics = [
    "Are you confused about choosing the right college?",
    "Not sure which course aligns with your career goals?",
    "Need guidance on the admission process?",
    "Looking for scholarships or financial aid options?",
    "Worried about balancing academics and college life?",
  ];
  
    return(
        <div
            data-aos="fade-up"
            className="bg-[var(--ask-question-bg-color)] my-5 relative flex justify-between rounded-lg p-3 hover:shadow-lg transition-all duration-200 ease-in-out"
          >
            <div>
              <h4 data-aos="fade-up" className="font-bold  text-lg">
                Are you confused into selecting College or Courses ?
              </h4>
              <ul data-aos="fade-up" className="list-disc pl-6 mt-2 text-sm">
                <ListMap object={collegeCounselingTopics} />
              </ul>
              <button
                data-aos="fade-up"
                className="shadow-md absolute bottom-3 mt-3 border-none bg-[var(--active-color)] text-white transition-all duration-200 ease-in flex gap-2 items-center rounded-full px-4 text-sm font-semibold border py-2"
              >
                Get Free Counselling
              </button>
            </div>

            <div className=" hidden md:block">
              <img loading="lazy" src="/Others/confused.png" alt="" />
            </div>
            <img
              loading="lazy"
              src="/Others/confused-b.png"
              alt=""
              className=" absolute bottom-0 right-2"
            />
          </div>
    )
}

export default Confused;