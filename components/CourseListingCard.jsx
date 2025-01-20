import { FaLongArrowAltRight } from "react-icons/fa";

const CourseListingCard = () => {
  return (
    <div className="bg-[var(--college-card-bg-color)] mb-3 p-2 border rounded-lg flex-col md:flex-row flex gap-2">
      <div className=" flex  items-center justify-center md:w-[135px] w-full rounded-lg h-[150px] md:aspect-square bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--college-card-bg-color)] to-[var(--light-color)]">
        <h3 className="text-[var(--active-color)] text-2xl font-semibold">
          B.Tech
        </h3>
      </div>
      <div className="flex-1">
        <h3 className=" text-lg font-raleway font-bold">
          Bachelor of Technology
        </h3>
        <div className="text-sm pb-2 text-[var(--muted-color)] flex flex-col md:flex-row md:gap-4">
          <p>
            <span className="text-black font-semibold">Course Duration :</span>{" "}
            4 years
          </p>
          <p>
            <span className="text-black font-semibold">Average Fees :</span> 50k
            - 1.5 L INR
          </p>
        </div>
        <div className="h-[1px] w-full bg-slate-200"></div>
        <div className="pt-1">
          <p className="text-sm line-clamp-2 ">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia,
            consectetur. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem ab earum quia ullam. Voluptates sequi quo corporis beatae placeat id blanditiis numquam ad velit nesciunt eaque architecto qui iste enim, voluptatibus eum illo nobis harum expedita! Nobis molestiae iusto assumenda voluptatum eos libero quae, similique quasi beatae accusamus nulla aspernatur.
          </p>
          
          <button className="w-full mt-4 border hover:border-[var(--active-color)] rounded-lg md:mt-3 hover:bg-[var(--active-color)] hover:text-white transition-all duration-200 ease-in-out  text-[var(--active-color)] py-2  text-sm font-semibold flex items-center gap-2 justify-center">
            View Details <FaLongArrowAltRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseListingCard;
