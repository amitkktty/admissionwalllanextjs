"use client";

import ContactSEO from "@/components/seo/ContactSEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    // subject: '',
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("Form Submitted:", formData);
  };

  return (
    <>
    <ContactSEO/>
      <div className="both-side-padding !container mx-auto">
        <div className=" mx-auto pb-5 pt-10  md:py-10 relative">
          <img
            className=" absolute z-[-1] size-full object-contain left-0 bottom-0"
            src="/Others/contact.png"
            alt="contact-bg"
          />
          <p className=" absolute text-[var(--college-card-bg-color)]  top-2 z-[-1]  text-7xl font-bold uppercase">
            Contact
          </p>
          <h2 className="text-3xl pt-1  text-black font-bold uppercase">
            Contact Us
          </h2>

          <div className=" flex flex-col-reverse md:flex-row justify-between mt-5 gap-5 md:gap-10">
            {/* Contact Details */}
            <div className=" flex-1  bg-[#ffffffde] px-2 py-3 rounded-md ">
              <div className="divide-y space-y-4">
                <div>
                  <h1 class=" text-lg font-semibold">
                    Have a question? Need Some Help? Or Just want to say hello?
                  </h1>
                  <p class="text-[var(--muted-color)]">
                    We would love to hear from you..
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold ">WE ARE LOCATED AT</h2>
                  <p className="text-[var(--muted-color)] uppercase mt-2">
                    Admission wala PRIVATE LIMITED
                  </p>
                  <p className="text-[var(--muted-color)] uppercase">
                    Boring Road , Patna Near Jamuna Apartment 2nd floor
                  </p>
                  <p className="text-[var(--muted-color)]">
                    Patna, Bihar, 800001
                  </p>
                </div>

                <div className="space-y-1 pt-3 text-[var(--active-color)]">
                  <div className="flex items-center hover:underline  space-x-3">
                    <Mail className="size-4" />
                    <Link href={"mailto:support@admissionwala.com"}>
                      support@admissionwala.com
                    </Link>
                  </div>
                  <div className="flex items-center hover:underline  space-x-3">
                    <Phone className=" size-4" />
                    <Link href={"tel:9000000000"}>9000000000</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-[#ffffffde] p-6 md:w-[40%] rounded-md "
            >
              <Input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                onChange={handleChange}
                className="bg-white"
              />
              <Input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                onChange={handleChange}
                className="bg-white"
              />
              {/* <Input type="text" name="subject" placeholder="Subject" required onChange={handleChange} /> */}
              <Textarea
                name="message"
                placeholder="Your Message"
                rows={4}
                required
                onChange={handleChange}
                className="bg-white"
              />
              <button
                type="submit"
                className="w-full bg-[var(--active-color)] py-2 rounded-md text-white"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="w-full mb-5 h-[350px] md:h-[400px] ">
        <iframe
          width={"100%"}
          height={"100%"}
          frameborder="0"
          src="https://www.google.com/maps/embed/v1/place?q=shish+technology&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
        ></iframe>
      </div>
    </>
  );
}
