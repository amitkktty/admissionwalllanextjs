"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { useState } from "react";

const ContactForm = () => {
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
  );
};

export default ContactForm;
