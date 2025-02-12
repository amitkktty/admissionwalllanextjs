import React from 'react'

const page = () => {
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return (
    <>
      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className=" md:flex-1 pb-6  rounded-lg bg-white">
          sdfghj
        </div>
        <div className=" md:w-[35%] lg:w-[28%] md:h-full md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
          <div className=" py-3 pb-3 rounded-lg bg-[var(--college-card-bg-color)]">
            <h3 className="text-md px-3 mb-3 font-semibold capitalize ">
              Others Course Related
            </h3>
            <hr />
            <div className="divide-y">
              aserdtfghj
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default page