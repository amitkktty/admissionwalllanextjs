import ListMap from "./ListMap";

const Confused = () => {
    const dummyArray = [
        "College Selection",
        "Course Selection",
        "Career Guidance",
        "Scholarship Guidance",
        "Admission Process",
        "Financial Aid",
      ];
    return(
        <div
            data-aos="fade-up"
            className="bg-[var(--ask-question-bg-color)] my-5 relative flex justify-between rounded-lg p-3"
          >
            <div>
              <h4 data-aos="fade-up" className="font-bold  text-lg">
                Are you confused into selecting College or Courses ?
              </h4>
              <ul data-aos="fade-up" className="list-disc pl-6 mt-2 text-sm">
                <ListMap object={dummyArray} />
              </ul>
              <button
                data-aos="fade-up"
                className="shadow-md mt-3 bg-[var(--active-color)] text-white transition-all duration-200 ease-in hover:shadow-lg hover:shadow-[var(--active-color)] flex gap-2 items-center rounded-full px-4 text-sm font-semibold border py-2"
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