import React from "react";

const GetInTouchFrom = () => {
  return (
    /* From Uiverse.io by antonypjohnson */
    <div class="bg-white  p-2 h-full">
      <h2 className="text-black font-raleway font-semibold text-center text-lg mb-3">
        Fill the From
      </h2>
      <div class="grid md:grid-cols-2 grid-cols-1 gap-6">
        <div id="input" class="relative">
          <input
            type="text"
            id="floating_outlined"
            class="block w-full text-sm h-[50px] px-4 text-slate-900 bg-white rounded-[8px] border border-violet-200 appearance-none focus:border-transparent focus:outline focus:outline-2 focus:outline-[var(--active-color)] focus:ring-0 hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 overflow-ellipsis overflow-hidden text-nowrap pr-[48px]"
            placeholder="Full name"
            value=""
          />
          <label
            for="floating_outlined"
            class="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-lg font-semibold leading-[150%] text-[var(--active-color)] peer-focus:text-[var(--active-color)] peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform -translate-y-[1.2rem] scale-75 top-2 z-10 origin-[0] bg-white disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-[1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
          >
            Full name
          </label>
        </div>

        <div id="input" class="relative">
          <input
            type="phone"
            id="floating_outlined"
            class="block w-full text-sm h-[50px] px-4 text-slate-900 bg-white rounded-[8px] border border-violet-200 appearance-none focus:border-transparent focus:outline focus:outline-2 focus:outline-[var(--active-color)] focus:ring-0 hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 overflow-ellipsis overflow-hidden text-nowrap pr-[48px]"
            placeholder="Phone"
            value=""
          />
          <label
            for="floating_outlined"
            class="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute font-semibold text-lg leading-[150%] text-[var(--active-color)] peer-focus:text-[var(--active-color)] peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform -translate-y-[1.2rem] scale-75 top-2 z-10 origin-[0] bg-white disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-[1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
          >
            Phone
          </label>
        </div>
      </div>
      <div id="input" class="relative mt-2">
        <textarea
          name="message"
          id="floating_outlined"
          class=" w-full px-4 pt-2 text-sm text-slate-900 bg-white rounded-[8px] border border-violet-200 appearance-none focus:border-transparent focus:outline focus:outline-2 focus:outline-[var(--active-color)] focus:ring-0 hover:border-brand-500-secondary- peer invalid:border-error-500 invalid:focus:border-error-500 overflow-ellipsis overflow-hidden text-nowrap "
          placeholder="Enter your message here"
          rows="3"
        ></textarea>
        <label
          for="floating_outlined"
          class="peer-placeholder-shown:-z-10 peer-focus:z-10 absolute text-[var(--active-color)] font-semibold text-lg leading-[150%]  peer-focus:text-[var(--active-color)] peer-invalid:text-error-500 focus:invalid:text-error-500 duration-300 transform -translate-y-[1.2rem] scale-75 top-2 z-10 origin-[0] bg-white disabled:bg-gray-50-background- px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-[1.2rem] rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
        >
          Message
        </label>
      </div>
      <div class="flex justify-center items-center mt-3">
        <button 
        className="text-[var(--active-color)]  bg-[var(--h-bg-color)] rounded-full hover:scale-95 px-4 py-2 hover:bg-[var(--active-color)] text-white text-sm  font-semibold  transition-all duration-300 ease-in-out "
        type="button">
          <div class="flex gap-2 items-center">Save changes</div>
        </button>
      </div>
    </div>
  );
};

export default GetInTouchFrom;
