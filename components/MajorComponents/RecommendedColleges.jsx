import dummyColleges from "@/app/constant";
import CollegeCardSlide from "./CollegeCardSlide";

const RecommendedColleges = () => {
  return (
    <div className="both-side-padding !container mx-auto">
      <h2 className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize ">
        <span className=" ">Recomended</span> Colleges
      </h2>
      <CollegeCardSlide object={dummyColleges} />
    </div>
  );
};

export default RecommendedColleges;
