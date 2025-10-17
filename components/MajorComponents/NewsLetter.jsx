"use client";
import { removeDoubleQuotes } from "@/app/helperFuncions";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import SelectTest from "../test/SelectTest";

const NewsLetter = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    email: "",
    number: "",
    course: "",
  });

  const transfromForReactSelect = (arr) => {
    return arr.map((item) => ({
      value: `${item.id}-${removeDoubleQuotes(item.name)}`,
      label: removeDoubleQuotes(item.name),
    }));
  };

  const handleCourseChange = (c) => {
    setFormData((prev) => ({ ...prev, course: c }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    setIsLoading(true);
    try {
      const apiUrl = "/api/news-letter";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setFormData({ email: "", number: "", course: "" });
        // showToast(data.message, "success");
        toast({
          variant: "success",
          duration: 2000,
          title: data.message,
          description: "Thank you for subscribing to our newsletter. Stay tuned for the latest updates.",
          // action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
        // return data;
      } else {
        // showToast(data.error, "error");
        toast({
          variant: "error",
          duration: 2500,
          title:'Something Went Wrong Try Again !' ,
          description: data.error,
          // action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
        // return data;
      }
    } catch (error) {
      console.error("An error occurred while making the API call:", error);
      return { success: false, error: error.message };
    }
    setIsLoading(false);
    // reset form data
  };

  useEffect(() => {
    fetch(
      "https://api.admissionwala.com/api/course-list?key=12321&columns=id,course_short_name as name"
    )
      .then((response) => response.json())
      .then((data) => setCourses(transfromForReactSelect(data.data)))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <h2
          data-aos="fade-up"
          className="text-2xl font-raleway text-white font-bold mb-2"
        >
          Subscribe to our Newsletter
        </h2>
        <p
          data-aos="fade-up"
          className="text-center text-[white] font-raleway font-semibold text-sm mb-5"
        >
          Subscribe to our newsletter to get the latest updates on our courses
          and events
        </p>
      </div>
     
      <form
        className="flex justify-between items-center flex-col md:flex-row gap-4"
        onSubmit={handleSubmit}
      >
        <div
          data-aos="fade-up"
          className="px-2 !w-full grid items-center gap-1.5"
        >
          <Input
            type="email"
            name="email"
            placeholder="Enter your Email"
            className="py-5 bg-white"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div
          data-aos="fade-up"
          className="px-2 !w-full grid items-center gap-1.5"
        >
          <Input
            type="text"
            name="number"
            placeholder="Enter your Number"
            className="py-5 bg-white"
            value={formData.number}
            onChange={handleInputChange}
            required
          />
        </div>

        <div
          data-aos="fade-up"
          className="px-2  !w-full grid items-center gap-1.5"
        >
          <span className="h-10 px-2 rounded-md overflow-hidden flex justify-between items-center bg-white !w-full">
            <SelectTest
              selectedValue={formData.course}
              courses={courses}
              fn={handleCourseChange}
              value={formData.course}
              isSm
            />
          </span>
        </div>

        <button
          data-aos="fade-up"
          className=" flex gap-3 h-9 items-center bg-white px-3 text-[var(--active-color)] rounded-lg font-raleway font-semibold text-sm border-[1px] shadow-lg hover:shadow-white border-white hover:border-[var(--active-color)] outline-white transition-all duration-200 ease-in"
          style={{ outline: "2px solid white" }}
        >
          {isLoading ? (
            <>
              <div class="size-6 border-4 border-t-[var(--active-color)] border-gray-300 rounded-full animate-spin"></div>

              <span>Processing...</span>
            </>
          ) : (
            <span className="uppercase">Subscribe</span>
          )}
        </button>
      </form>
    </>
  );
};

export default NewsLetter;
