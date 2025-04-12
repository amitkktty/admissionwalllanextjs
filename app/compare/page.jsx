"use client";

import comPareStore from "@/Store/compareStore";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { IoGitCompareSharp } from "react-icons/io5";
import CompareCollegeCard from "./CompareCollegeCard";
import CommentForm from "@/components/MajorComponents/CommentForm";
import ComparisionData from "./ComparisionData";

const ComparePage = () => {
  const [viewAll, setViewAll] = useState(false);
  const [viewAllComparisonData, setViewAllComparisonData] = useState(false);
  const { noOfCollegesWantToCompare, compareColleges, setOpenModal } =
    comPareStore();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      const id = url.searchParams.get("id") || "";
      const name = url.searchParams.get("name") || "";
      if (id && name) setOpenModal(true);
    }
  }, []);

  return (
    <>
      <div className="both-side-padding mx-auto !container">
        <div className="relative mb-5 mt-3 rounded-md overflow-hidden bg-white p-2">
          <h1 className="text-lg font-semibold">IIT Bombay vs IIT Madras</h1>
          <div
            className={`mt-1 text-sm overflow-hidden transition-all duration-500 ${
              viewAll ? "max-h-[1000px] overflow-y-auto" : "max-h-[50px]"
            }`}
          >
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse
              voluptates repellendus aspernatur totam odio voluptas molestias
              dicta molestiae debitis natus enim eum nostrum possimus ut
              praesentium porro provident, fugiat ratione! Numquam tenetur
              nesciunt adipisci laboriosam. Necessitatibus optio repellendus,
              consectetur aspernatur, nostrum ea aperiam, atque laboriosam dolor
              eligendi magnam ipsum debitis assumenda quo. Sapiente adipisci
              eaque, error officia reiciendis cumque debitis cum exercitationem
              sint quae modi ex fugit architecto id nostrum soluta, quis impedit
              quaerat natus deserunt ipsum. Ea officia fugiat sit perferendis!
              Quod dolores perferendis sint unde. Amet quam voluptatem
              laudantium accusantium sunt, atque nesciunt aspernatur tenetur
              quod! Delectus tempora laborum quos facere eos maiores ipsam saepe
              alias sint pariatur, sunt sed quam voluptate earum assumenda
              minima labore repellat nobis quaerat nesciunt mollitia cumque
              molestiae ratione! Dolorum, esse provident iste nulla hic ea
              inventore perspiciatis cupiditate magnam. Nulla, eaque iste
              dolorum tempore sunt saepe adipisci esse at corporis! Nulla sed ut
              impedit facere eligendi rem. Magnam distinctio architecto commodi
              fuga, soluta, quos quaerat consequatur illum quibusdam laudantium,
              officiis consequuntur sed hic delectus fugiat quo. Laboriosam nemo
              numquam doloremque enim ab, libero quasi ullam officia repudiandae
              ad animi, dolor sit repellendus dolores ex saepe fugiat vitae
              recusandae adipisci accusamus provident. Repellendus dicta tempore
              tenetur voluptatibus cumque dolor quam voluptatem ut unde enim
              harum, explicabo qui animi maiores, recusandae repudiandae
              eligendi aliquid officia. Molestias ducimus adipisci, ex cumque
              sapiente ut est sequi, consectetur, dolor accusamus laborum soluta
              accusantium blanditiis? Nisi recusandae sint aperiam? Inventore
              rerum vitae dignissimos pariatur delectus asperiores voluptates,
              aperiam maxime dolor commodi impedit architecto iure, unde
              officiis voluptatem voluptatibus. Vero fugit blanditiis cumque
              error numquam impedit quam quos ad placeat laudantium consequatur
              magni, tempora animi ipsa enim culpa dolores, aut mollitia,
              sapiente ex nesciunt. Eum dignissimos magni ipsum nihil officiis
              aperiam tempora sapiente ad in. Aliquid earum beatae odio,
              reprehenderit at cupiditate delectus vero aspernatur repellat
              ipsam nesciunt ducimus suscipit accusamus eius dignissimos.
              Accusantium architecto totam ullam ducimus officiis amet
              consequatur dolores cupiditate earum voluptatem, possimus animi a,
              quo beatae sequi iste minima quae eligendi sint enim molestiae
              sapiente maiores assumenda porro! Eligendi labore inventore,
              voluptate nesciunt eos sed, tempora hic id repellat sint quaerat
              tempore saepe error molestiae. Repudiandae officiis, quibusdam
              aperiam voluptate eaque, incidunt necessitatibus, officia quaerat
              rem at sint odio dolorem dolorum impedit a omnis aspernatur maxime
              eligendi adipisci praesentium veritatis? Enim, ea velit,
              temporibus excepturi cupiditate vitae assumenda blanditiis,
              sapiente necessitatibus debitis ipsam consequatur fuga nostrum?
              Accusamus sint iusto enim repudiandae quisquam doloribus beatae
              voluptates maiores excepturi sequi assumenda similique qui,
              corrupti voluptatum voluptatibus, error quas. Nam incidunt sunt
              rerum ad sint minima repellat neque quisquam doloremque eaque odit
              laborum accusamus exercitationem officia tempore beatae, ut cum
              saepe illo numquam repudiandae magnam excepturi earum. Voluptate
              voluptates, eligendi qui quis ratione aliquam eum impedit optio
              aspernatur, perspiciatis quisquam at ipsa quidem atque. Possimus,
              odio! Veritatis fugit perferendis assumenda neque voluptatibus
              consequatur molestias id ullam, voluptatum eius laborum quidem,
              vitae eum dignissimos repudiandae. Nisi doloremque ipsam molestiae
              vitae soluta, suscipit perspiciatis harum, aperiam possimus, eum
              itaque eos?
            </p>

            <div
              className={`absolute  bottom-0 w-full  ${
                !viewAll &&
                "bg-gradient-to-t from-white  to-transparent  h-[80%] left-0"
              }`}
            >
              <button
                onClick={() => setViewAll(!viewAll)}
                className={` flex justify-center items-center gap-[1px] absolute bottom-[2px] ${
                  viewAll ? "right-3 bottom-2" : "left-[calc(50%-27px)]"
                } text-xs text-[var(--active-color)] hover:underline font-semibold`}
              >
                {viewAll ? "Read Less" : "Read More"}{" "}
                {viewAll ? (
                  <ChevronUp className="size-4" />
                ) : (
                  <ChevronDown className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>
        <div
          className={`flex ${
            !compareColleges.length > 0 && "justify-center md:justify-normal"
          } gap-7 pb-2 mb-3  overflow-x-auto`}
        >
          {compareColleges.map((college, index) => (
            <div className=" relative" key={index}>
              <CompareCollegeCard object={college} />
              {compareColleges && index + 1 < noOfCollegesWantToCompare && (
                <div className=" z-10 w-[1px] -right-4 top-2 md:top-4 absolute h-[85%] md:h-[90%] flex items-center  bg-[var(--active-color)] ">
                  <span className=" uppercase bg-[var(--active-color)] rounded-full p-1 px-[0.35rem] text-[0.5rem] font-semibold -ml-[0.7rem] text-white ">
                    or
                  </span>
                </div>
              )}
            </div>
          ))}
          {compareColleges &&
            compareColleges.length < noOfCollegesWantToCompare && (
              <CompareCollegeCard />
            )}
        </div>
        {compareColleges.length > 2 && !viewAllComparisonData && (
          <div className=" flex justify-center mb-5">
            <button
              onClick={() => setViewAllComparisonData(true)}
              className="py-2 flex group mt-5 w-fit items-center gap-2 text-md font-sans px-5 text-white bg-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
            >
              Compare All Colleges{" "}
              <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100">
                <IoGitCompareSharp />
              </span>
            </button>
          </div>
        )}
        {viewAllComparisonData && (
          <div className=" my-5">
            <ComparisionData />
          </div>
        )}

        <div className=" my-5">
          <CommentForm />
        </div>
      </div>
    </>
  );
};

export default ComparePage;
