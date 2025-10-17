'use client'

import useAppStore from "@/Store/useAppStore";

const AskQuestionSection = () => {
  const {setAskQuestionOpen} = useAppStore()
  return (
    <div className="bg-[var(--ask-question-bg-color)] relative py-1 mt-4">
      <div className="both-side-padding py-10 md:pt-5 md:py-0 !container mx-auto flex justify-between items-center">
        <div>
          <p className="text-[var(--active-color)] text-sm">
            Ask us and get personalized response free of cost.
          </p>
          <p className="text-md font-bold ">
            Still have questions about B Tech?
          </p>
          <button onClick={()=>setAskQuestionOpen(true)} className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
            Ask a Question
          </button>
        </div>
        <div className=" hidden md:block relative">
          <img
            loading="lazy"
            src="/course-page/question-r.png"
            alt="question"
            className="h-[250px] -mb-[22px] object-contain"
          />
          <img
            loading="lazy"
            src="/course-page/question-b.png"
            alt=""
            className=" absolute w-full h-[200px] -bottom-1 right-[150%]"
          />
        </div>
      </div>
      <img
        loading="lazy"
        src="/course-page/Blob-l.png"
        alt=""
        className=" absolute top-3 h-[250px]"
      />
    </div>
  );
};

export default AskQuestionSection;
