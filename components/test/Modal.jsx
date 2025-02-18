"use client";
import { Dialog, DialogContent } from "@/components/ui/custom-dialog";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import {
  FaLock,
  FaRegEye,
  FaRegEyeSlash,
  FaUnlockAlt,
  FaUser,
  FaUserGraduate,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdCall, MdEmail } from "react-icons/md";
import Select from 'react-select';
import SelectTest from "./SelectTest";

const Modal = () => {
  const { isAuthModalOpen, setAuthModalOpen, isUserLoggedIn, setUserLoggedIn } =
    useAppStore();
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [isConfirmPasswordShow, setIsConfirmPasswordShow] = useState(false);
  const [isLoginPage, setIsLoginPage] = useState(false);
  const [courses, setCourses] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    location: "",
    selectedCourse: "",
    password: "",
    confirmPassword: "",
    updateOnWhatsApp: false,
  });

  // Handle input change for all form fields
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    if (formData.mobile === "8102560390" && isLoginPage) {
      setUserLoggedIn(true);
    }
  };
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  const transfromForReactSelect = (arr) => {
    return arr.map((item) => ({
      value: `${item.id}-${removeDoubleQuotes(item.name)}`,
      label: removeDoubleQuotes(item.name),
    }));
  };
  useEffect(() => {
    // Fetching data from the API
    fetch(
      "https://admissioninnepal.in/api/course-list?key=12321&columns=id,course_short_name as name"
    )
      .then((response) => response.json())
      .then((data) => setCourses(transfromForReactSelect(data.data)))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  useEffect(() => {
    let timeout;
    if (!isUserLoggedIn && !isAuthModalOpen) {
      timeout = setTimeout(() => {
        setAuthModalOpen(true);
      }, 20000);
    }
    return () => clearTimeout(timeout);
  }, [isUserLoggedIn, isAuthModalOpen]);
  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];

  return (
    <Dialog
      open={isAuthModalOpen && !isUserLoggedIn}
      onOpenChange={setAuthModalOpen}
    >
      <DialogContent className="flex flex-col md:flex-row border-none outline-none rounded-lg w-[95dvw] overflow-hidden min-h-[80dvh] md:h-[80dvh]  max-h-[450px] max-w-[1002px] p-0">
        <div className="md:w-[28%] bg-[var(--h-bg-color)] text-white md:p-2">
          <img loading="lazy"
            src="/Logo/admission-wala-white-logo.png"
            className="h-[4rem]"
            alt="logo"
          />
          <div className={`hidden ${!isLoginPage && "md:block"} py-5`}>
            <h2 className=" font-semibold  pl-2">Why register with us ?</h2>
            <ul className=" list-disc pl-6 text-sm space-y-3 mt-3 ">
              <li>Upto 50% discount on admission form</li>
              <li>24x7 Counselling facilities available</li>
              <li>Ask & received answer to the admission expert</li>
              <li>You won&apos;t get unwnated caoll from third party</li>
            </ul>
          </div>
          <div className={`hidden ${isLoginPage && "md:block"} py-5`}>
            <h2 className="font-semibold pl-2">Why Log In with Us?</h2>
            <ul className="list-disc pl-6 text-sm space-y-2">
              <li>Access personalized study abroad guidance</li>
              <li>Track your application status in real-time</li>
              <li>Get expert answers to your study-related questions</li>
              <li>Secure and hassle-free access to exclusive offers</li>
            </ul>
          </div>

          {/* <div className="flex h-[70%] justify-center items-center">
              <h2 className=" uppercase text-4xl">Welcome back</h2>
            </div> */}
        </div>
        <div className="flex-1 flex flex-col md:justify-center relative">
          <div className=" absolute bottom-0 opacity-[.06] right-0 bg-[var(--h-bg-color)] size-36 z-[-1] rounded-tl-[200%]"></div>
          <h1 className="font-bold px-2 text-xl text-[var(--h-bg-color)]">
            {isLoginPage ? "Welcome Back" : "Register Now to Apply"}
          </h1>
          <p className=" text-sm px-2 text-[var(--muted-color)]">
            Get details & latest updates
          </p>

          <form
            className="px-3 overflow-y-auto max-h-[calc(80dvh-9rem)] mt-3 md:mt-10"
            onSubmit={handleSubmit}
          >
            {!isLoginPage && (
              <>
                <div className="w-full grid md:grid-cols-2 gap-4">
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <FaUser className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <MdEmail className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <MdCall className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="text"
                      name="mobile"
                      placeholder="Mobile Number"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <FaLocationDot className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Location/City/State*"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <FaUnlockAlt className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type={isPasswordShow ? "text" : "password"}
                      name="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                    <div
                      className="mr-2 cursor-pointer"
                      onClick={() => setIsPasswordShow(!isPasswordShow)}
                    >
                      {isPasswordShow ? (
                        <FaRegEye className="text-xl text-[var(--h-bg-color)]" />
                      ) : (
                        <FaRegEyeSlash className="text-xl text-[var(--h-bg-color)]" />
                      )}
                    </div>
                  </div>
                  <div className="bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <FaLock className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type={isConfirmPasswordShow ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                    <div
                      className="mr-2 cursor-pointer"
                      onClick={() =>
                        setIsConfirmPasswordShow(!isConfirmPasswordShow)
                      }
                    >
                      {isConfirmPasswordShow ? (
                        <FaRegEye className="text-xl text-[var(--h-bg-color)]" />
                      ) : (
                        <FaRegEyeSlash className="text-xl text-[var(--h-bg-color)]" />
                      )}
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--lighter-bg-color)] mt-4 mb-2 md:mb-7 h-10 pr-2 rounded-md pl-2 flex gap-2 items-center">
                  <FaUserGraduate className="text-xl text-[var(--h-bg-color)]" />
                  {/* <select
                    name="selectedCourse"
                    value={formData.selectedCourse}
                    onChange={handleInputChange}
                    className="max-h-24 flex-1 bg-[var(--lighter-bg-color)] focus:outline-none border-none outline-none"
                  >
                    <option value="" disabled>
                      Select course, you are interested in
                    </option>
                    {courses &&
                      courses.map(
                        (course, index) =>
                          removeDoubleQuotes(course.name) && (
                            <option
                              key={index}
                              value={
                                course.id +
                                "-" +
                                removeDoubleQuotes(course.name)
                              }
                              className="bg-[var(--lighter-bg-color)] px-2"
                            >
                              {removeDoubleQuotes(course.name)}
                            </option>
                          )
                      )}
                  </select> */}
                  <Select
                    defaultValue={selectedOption}
                    onChange={setSelectedOption}
                    options={courses}
                    className="max-h-24 flex-1 bg-[var(--lighter-bg-color)] focus:outline-none border-none outline-none"
                  />
                </div>
                {/* <SelectTest/> */}
              </>
            )}

            {isLoginPage && (
              <>
                <div className="flex flex-col md:items-center md:flex-row gap-1">
                  <div className="flex-1 bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <MdEmail className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                  <span className="text-center font-thin uppercase text-[var(--light-color)]">
                    or
                  </span>
                  <div className=" flex-1 bg-[var(--lighter-bg-color)] rounded-md pl-2 flex gap-2 items-center">
                    <MdCall className="text-xl text-[var(--h-bg-color)]" />
                    <input
                      type="text"
                      name="mobile"
                      placeholder="Mobile Number"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                    />
                  </div>
                </div>
                <div className="bg-[var(--lighter-bg-color)] my-4 rounded-md pl-2 flex gap-2 items-center">
                  <FaUnlockAlt className="text-xl text-[var(--h-bg-color)]" />
                  <input
                    type={isPasswordShow ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
                  />
                  <div
                    className="mr-2 cursor-pointer"
                    onClick={() => setIsPasswordShow(!isPasswordShow)}
                  >
                    {isPasswordShow ? (
                      <FaRegEye className="text-xl text-[var(--h-bg-color)]" />
                    ) : (
                      <FaRegEyeSlash className="text-xl text-[var(--h-bg-color)]" />
                    )}
                  </div>
                </div>
              </>
            )}

            <div className="flex justify-between md:justify-normal gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="updateOnWhatsApp"
                  checked={formData.updateOnWhatsApp}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="group peer bg-white rounded-full duration-300 w-10 h-5 ring-2 ring-[var(--muted-color)] after:duration-300 after:bg-[var(--muted-color)] peer-checked:after:bg-[var(--h-bg-color)] peer-checked:ring-[var(--h-bg-color)] after:rounded-full after:absolute after:size-4 after:top-3 md:after:top-[2px] after:left-[2px] after:right-[2px] after:flex after:justify-center after:items-center peer-checked:after:translate-x-5 peer-hover:after:scale-95"></div>
              </label>
              <p
                onClick={handleInputChange}
                className="cursor-pointer text-sm md:text-md text-[var(--muted-color)]"
              >
                Stay updated with important information directly on your
                WhatsApp
              </p>
            </div>

            <div className="flex flex-col md:flex-row my-4 md:my-0 md:mt-10 justify-between md:pr-20 gap-3 md:gap-5 items-center">
              <button
                type="submit"
                className="bg-[var(--h-bg-color)] text-white uppercase py-2 px-10 hover:shadow-md hover:shadow-[var(--h-bg-color)] rounded-sm active:scale-95"
              >
                {isLoginPage ? "Login" : "Register"}
              </button>
              <p className="text-sm text-[var(--muted-color)]">
                {isLoginPage ? "Don't have an account" : "Already Registered"}?
                Click here to{" "}
                <span
                  onClick={() => setIsLoginPage(!isLoginPage)}
                  title={!isLoginPage ? "Login" : "Register"}
                  className="text-[var(--h-bg-color)] whitespace-nowrap cursor-pointer font-semibold underline"
                >
                  {!isLoginPage ? "Login here" : "Register here"}
                </span>
              </p>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
