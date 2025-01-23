"use client";
import { usePathname } from "next/navigation";

import { PiShareFatLight } from "react-icons/pi";
import { CheckCheck, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaQuora,
  FaSnapchatGhost,
  FaTelegramPlane,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaSnapchat, FaXTwitter } from "react-icons/fa6";
import { ShareSocial } from "react-share-social";
import { MdPadding } from "react-icons/md";
import { m } from "framer-motion";

const ShareDiv = () => {
  const [isCopy, setIsCopy] = useState(false);
  const [url, setUrl] = useState("");
  const path = usePathname();
  function transformUrl(input) {
    const match = input.match(/\/(exam_details|course_details|college_details|university_details|blog_details)\/\d+-(.+)/);
  
    if (match) {
      const typeMap = {
        exam_details: "Exam",
        course_details: "Course",
        college_details: "College",
        university_details: "University",
        blog_details: "Blog",
        news_details: "News",
      };
  
      const type = typeMap[match[1]]; // Map route type
      const decodedName = decodeURIComponent(match[2]); // Decode the name
  
      return `/${type}/${decodedName}`;
    }
  
    // Handle other static routes
    if (/\/(exams|courses|colleges|universities|blogs|news)$/.test(input)) {
      return input.replace("_details", "");
    }
  
    // Return input if no match
    return input;
  }
  
  //  console.log('pathURL', transformUrl(path));
  const handleOpen = () => {
    setUrl(window.location.href);
  };
  const handleCopy = () => {
    setIsCopy(true);
    navigator.clipboard.writeText(url);
    setTimeout(() => {
      setIsCopy(false);
    }, 1000);
  };
  const platforms = ["Facebook", "WhatsApp", "Twitter", "LinkedIn", "Telegram", "Reddit"].map(p => p.toLowerCase().replace(/\s+/g, ""));
  const shareStyle = {
    root: {
      padding: "0",
      margin: "0",
      boxSizing: "border-box",
    },
    copyContainer: {
      display: "none",
    },
  };
  return (
    <div className=" py-2 text-white text-sm border-b border-[var(--muted-color)] bg-[var(--share-bg-color)]">
      <div className="both-side-padding flex justify-between items-center !container mx-auto">
        <p className=" whitespace-nowrap">
          Home
          <span className={`capitalize ${path === "/" ? "hidden" : ""}`}>
            {transformUrl(path)}
          </span>
        </p>
        <Dialog>
          <DialogTrigger asChild>
            <p
              className="flex gap-2 items-center cursor-pointer"
              onClick={handleOpen}
            >
              <PiShareFatLight className="text-xl" />
              Share Page
            </p>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md ">
            <DialogHeader>
              <DialogTitle>Share link</DialogTitle>
              <DialogDescription>
                Anyone who has this link will be able to view this.
              </DialogDescription>
            </DialogHeader>
            <ShareSocial
              url={url}
              socialTypes={platforms}
              style={shareStyle}
            />
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="link" className="sr-only">
                  Link
                </Label>
                <Input id="link" defaultValue={url} readOnly />
              </div>
              <Button
                type="submit"
                size="sm"
                className="px-3 bg-[var(--active-color)]"
                onClick={handleCopy}
              >
                <span className="sr-only">Copy</span>
                {isCopy ? <CheckCheck /> : <Copy />}
              </Button>
            </div>

            {/* <div className="flex items-center gap-2 justify-between">
                  <span className="h-10 w-10 social-icon before:bg-[#25d366] border-[#25d366] text-[#25d366] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaWhatsapp />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaFacebookF />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#fc2448] border-[#fc2448] text-[#fc2448] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaInstagram />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#31a8df] border-[#31a8df] text-[#31a8df] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaTelegramPlane />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#fffc00] border-[#fffc00] text-[#fffc00] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaSnapchatGhost />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#f52936] border-[#f52936] text-[#f52936] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaQuora />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[#0866ff] border-[#0866ff] text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaLinkedinIn />
                  </span>
                  <span className="h-10 w-10 social-icon before:bg-[black] border-[black] text-black hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center text-2xl border font-semibold">
                    <FaXTwitter />
                  </span>
                  
                  
                  
                </div> */}
            <DialogFooter className="sm:justify-start">
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  Close
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ShareDiv;
