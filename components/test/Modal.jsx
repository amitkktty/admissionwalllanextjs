"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { FaUser, FaUserGraduate } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdCall, MdEmail } from "react-icons/md";

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isChecked, setIsChecked] = useState(false);

  const handleChange = () => {
    setIsChecked(!isChecked);
  };
  const handleLogin = () => {
    // Add login logic here
    console.log("Logging in with:", { email, password });
    setIsOpen(false); // Close modal after login
  };
  return (
    <>
      {/* Button to trigger modal */}
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white"
      >
        Login
      </Button>

      {/* Dialog component from Shadcn UI */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className=" flex  border-none outline-none rounded-lg min-w-[802px] max-w-[802px] p-0">
          <div className="w-[35%] bg-[var(--active-color)] text-white p-2">
            <img
              src="/Logo/admission-wala-white-logo.png"
              className="h-[4rem]"
              alt="logo"
            />
            <div className="py-5">
              <h2 className=" font-semibold  pl-2">Why register with us ?</h2>
              <ul className=" list-disc pl-6 text-sm space-y-2 ">
                <li>Upto 50% discount on admission form</li>
                <li>24x7 Counselling facilities available</li>
                <li>Ask & received answer to the admission expert</li>
                <li>You won&apos;t get unwnated caoll from third party</li>
              </ul>
            </div>
          </div>
          <div className="flex-1">
            <h1 className="font-bold text-2xl text-[var(--active-color)]">
              Register Now to Apply
            </h1>
            <p className=" text-sm text-[var(--muted-color)]">
              Get details & latest updates
            </p>

            <form className=" px-3 mt-5">
              <div className="w-full grid grid-cols-2 gap-3">
                <div className="bg-[var(--medium-light-color)] rounded-md pl-2 flex gap-2 items-center">
                  <FaUser className="text-2xl text-[var(--active-color)]" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                  />
                </div>
                <div className="bg-[var(--medium-light-color)] rounded-md pl-2 flex gap-2 items-center">
                  <MdEmail className="text-2xl text-[var(--active-color)]" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                  />
                </div>
                <div className="bg-[var(--medium-light-color)] rounded-md pl-2 flex gap-2 items-center">
                  <MdCall className="text-2xl text-[var(--active-color)]" />
                  <input
                    type="text"
                    placeholder="Mobile Number"
                    className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                  />
                </div>
                <div className="bg-[var(--medium-light-color)] rounded-md pl-2 flex gap-2 items-center">
                  <FaLocationDot className="text-2xl text-[var(--active-color)]" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                  />
                </div>
              </div>
              <div className="bg-[var(--medium-light-color)] my-3 rounded-md pl-2 flex gap-2 items-center">
                <FaUserGraduate className="text-2xl text-[var(--active-color)]" />
                <input
                  type="text"
                  placeholder="Select Course,you interest in"
                  className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                />
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={isChecked}
                  onChange={handleChange}
                />
                <div className="group peer bg-white rounded-full duration-300 w-12 h-6 ring-2 ring-[var(--muted-color)] after:duration-300 after:bg-[var(--muted-color)] peer-checked:after:bg-[var(--active-color)] peer-checked:ring-[var(--active-color)] after:rounded-full after:absolute after:size-4 after:top-1 after:left-1 after:right-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-6 peer-hover:after:scale-95"></div>
              </label>
              <p></p>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Modal;
