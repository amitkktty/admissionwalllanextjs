'use client'

import NumberTicker from "@/components/ui/number-ticker"
import Link from "next/link"
import { FiBookOpen } from "react-icons/fi"
import { HiMiniUserGroup } from "react-icons/hi2"
import { RiGraduationCapLine } from "react-icons/ri"
import { TfiWrite } from "react-icons/tfi"
import ReactPlayer from "react-player"

const HowToFill = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse py-5 md:items-center  gap-5 justify-between">
      <div
        data-aos="fade-up"
        className="grid grid-cols-2 bg-white rounded-md border divide-y divide-x"
      >
        <Link
          data-aos="fade-right"
          data-aos-delay="100"
          href={"/colleges"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <img src="/application/search.png" className="size-[5.1rem] object-contain" alt="search" />
          <p className="uppercase font-semibold text-center text-sm mt-2  text-[var(--muted-color)]">
           Search or Select College
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="100"
          href={"#"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <img src="/application/form.png" className="size-[5.1rem] object-contain" alt="form" />
          <p className="uppercase font-semibold text-center text-sm mt-2  text-[var(--muted-color)]">
           Fill your From
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="100"
          href={"#"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <img src="/application/payment.png" className="size-[5.1rem] object-contain" alt="payment" />
          <p className="uppercase font-semibold text-center text-sm mt-2  text-[var(--muted-color)]">
          Make Payment
          </p>
        </Link>
        <Link
          data-aos="fade-right"
          data-aos-delay="100"
          href={"#"}
          className="flex hover:bg-[var(--college-card-bg-color)] cursor-pointer justify-center items-center flex-col p-5 "
        >
          <img src="/application/admission.png" className="size-[5.1rem] object-contain" alt="admission" />
          <p className="uppercase font-semibold text-center text-sm mt-2  text-[var(--muted-color)]">
           Get your Dream college
          </p>
        </Link>
       
      </div>
      <div
        data-aos="fade-up"
        className="h-[350px] w-full md:max-w-[70%] bg-[var(--muted-color)] rounded-md overflow-hidden"
      >
        <ReactPlayer
          width="100%"
          height="100%"
          url={`https://youtu.be/UTky8eipUhA?si=JIkmwyLhQzUcbbIc`}
          config={{
            youtube: {
              playerVars: { showinfo: 1 },
              rel: 0,
            },
          }}
          light={
            <img
              src="https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D"
              className="size-full object-cover"
              alt="Thumbnail"
            />
          }
          controls
        />
      </div>
    </div>
  )
}

export default HowToFill