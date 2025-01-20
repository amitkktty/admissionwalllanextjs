import { FaRegPenToSquare } from 'react-icons/fa6'
import SmButton from './SmButton'
import { ChevronRight } from 'lucide-react'

const TrendingExams = ({object}) => {
  return (
    <>
     <div className="flex gap-3 justify-center md:items-center ">
              <FaRegPenToSquare
                className="text-5xl text-[var(--active-color)]"
              />
              <div>
                <h3 className="text-lg text-[var(--active-color)] font-bold">
                  Trending Exams
                </h3>
                <p className="text-[var(--muted-color)] leading-4 text-[14px]">
                  Explore the top 10 B.Tech courses offered by reputable
                  institutions across India
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1 md:gap-2 mt-3">
              {object.map((examName, index) => (
                <SmButton key={index} object={examName} />
              ))}
              <button className="py-1 flex justify-between items-center h-8 text-nowrap hover:bg-[var(--active-color)] hover:text-white px-4 text-[var(--active-color)] font-semibold rounded-full text-sm border border-[var(--active-color)] transition-all duration-300 ease-linear bg-[var(--lighter-bg-color)]">
                View More <ChevronRight className="h-4 font-extrabold" />
              </button>
            </div> 
    </>
  )
}

export default TrendingExams
