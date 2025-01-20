"use client";
import { usePathname } from "next/navigation";

import { PiShareFatLight } from "react-icons/pi";
import { CheckCheck, Copy } from "lucide-react"
 
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react";

const ShareDiv = () => {
    const [isCopy,setIsCopy]= useState(false);
    const [url,setUrl] = useState('');
    const path = usePathname();
    
    const handleOpen = () => {
        setUrl(window.location.href);
    }
const handleCopy = () => {
    setIsCopy(true);
    navigator.clipboard.writeText(url);
    setTimeout(() => {
        setIsCopy(false);
    }, 1000);
}
  
  return (
    <div className=" py-2 text-white text-sm border-b border-[var(--muted-color)] bg-[var(--share-bg-color)]">
      <div className="both-side-padding flex justify-between items-center !container mx-auto">
        <p className=" whitespace-nowrap">Home<span className={`capitalize ${path === '/'? 'hidden':''}`} >{path}</span></p>
        <Dialog>
      <DialogTrigger asChild>
      <p className="flex gap-2 items-center cursor-pointer" onClick={handleOpen} >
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
        <div className="flex items-center space-x-2">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="link" className="sr-only">
              Link
            </Label>
            <Input
              id="link"
              defaultValue={url}
              readOnly
            />
          </div>
          <Button type="submit" size="sm" className="px-3 bg-[var(--active-color)]" onClick={handleCopy} >
            <span className="sr-only">Copy</span>
            {isCopy?<CheckCheck />:<Copy />}
          </Button>
        </div>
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
