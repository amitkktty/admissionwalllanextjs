"use client";

import {
  Dialog,
  DialogContent
} from "@/components/ui/custom-dialog";
import { useState } from "react";

export default function CounsellingFormDialog() {
  const [open, setOpen] = useState(true);
  return (
    <div className="text-center mt-10">
      {/* Trigger button for dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        {/* <DialogTrigger asChild>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-md">
            Open Counselling Form
          </button>
        </DialogTrigger> */}

        {/* Dialog content */}
        <DialogContent className=" md:min-w-[80vw] md:max-w-[81vw] md:max-h-[95dvh] p-0 m-0 bg-white rounded-xl shadow-md">
          <div className="flex flex-col md:flex-row   w-full ">
            {/* Left Section */}
            <div className="w-full hidden md:block max-w-[18rem]  border-r border-gray-300 p-4">
              <h2 className="font-semibold text-lg mb-4">
                How Collegedunia helps you in Admission
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Brochure Details",
                  "Check Detailed Fees",
                  "Shortlist & Apply",
                  "24/7 Counselling",
                  "Scholarships",
                  "Application Deadlines",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center text-sm"
                  >
                    <div className="bg-gray-100 rounded-full p-3 mb-2">
                      {/* You can add SVG icons here */}
                      📄
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <h2 className="font-semibold text-lg mb-2">What people say</h2>
                <div className="flex items-center gap-3 bg-gray-100 p-3 rounded-md">
                  <div className="w-10 h-10 rounded-full bg-gray-300"></div>
                  <p className="text-sm">
                  &quot;I was anxious about my exam preparation. Collegedunia
                    helped me ace it.&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* Right Section */}
            <div className="w-full max-w-[20rem]  p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                <div>
                  <h2 className="font-bold whitespace-nowrap text-[var(--active-color)] text-xl">
                    Register Now To Apply
                  </h2>
                  <p className="text-sm">VIT Bhopal University, Bhopal</p>
                </div>
              </div>

              <h3 className="text-[var(--active-color)] font-semibold mb-2">
                Edit basic details
              </h3>

              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                <select className="flex-1 border border-gray-300 rounded p-2">
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                  <option>ME/M.Tech - Masters (Technology)</option>
                </select>
                <div className="flex whitespace-nowrap  gap-2">
                  {/* <input
                    type="checkbox"
                    id="onlineOfflineCheckbox"
                    className="toggle toggle-sm"
                  /> */}

                  <label class="relative inline-flex items-center cursor-pointer">
                    <input class="sr-only peer" value="" type="checkbox" />
                    <div class="peer border border-red-600 peer-checked:border-[var(--active-color)] rounded-full duration-100 after:duration-500 w-14 h-7 peer-focus:outline-none  after:content-['No'] after:absolute after:outline-none after:rounded-full after:size-6  after:bg-red-600 after:text-xs after:top-[2px] after:left-1 after:flex after:justify-center after:items-center  after:text-white after:font-normal peer-checked:after:translate-x-[1.5rem] peer-checked:after:content-['Yes'] peer-checked:after:bg-[var(--active-color)]  peer-checked:after:border-white"></div>
                  </label>
                  <label htmlFor="onlineOfflineCheckbox" className="text-sm">
                    Looking For Online/Distance Course?
                  </label>
                </div>
              </div>

              <p className="text-xs mb-4">
                By submitting this form, you accept and agree to our{" "}
                <span className="text-blue-500 underline">Terms of Use</span>.
              </p>

              <button className="bg-[var(--active-color)] hover:bg-[var(--active-color)] text-white px-6 py-2 rounded-lg text-sm">
                SUBMIT
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
