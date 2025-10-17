import SmButton from "@/components/SmButton";
import Marquee from "@/components/ui/marquee";

const SmButtonSlide = ({object}) => {
  return (
    <div>
      <div className="relative flex  flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:50s] ">
            {object.map((course, index) => (
              <SmButton key={index} btn={course} />
            ))}
          </Marquee>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-white dark:from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-white dark:from-background"></div>
        </div>
        <hr />
    </div>
  )
}

export default SmButtonSlide
