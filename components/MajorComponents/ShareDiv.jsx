"use client";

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
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import SocialShare from "./SocialShare";

const ShareDiv = () => {
  const { isShareMenuOpen, toggleShareMenu } = useAppStore();
  const [isCopy, setIsCopy] = useState(false);
  const [url, setUrl] = useState("");

  const handleCopy = () => {
    setIsCopy(true);
    navigator.clipboard.writeText(url);
    setTimeout(() => {
      setIsCopy(false);
    }, 1000);
  };

  useEffect(() => {
    if (isShareMenuOpen) {
      setUrl(window.location.href);
    }
  }, [isShareMenuOpen]);

  return (
    <Dialog open={isShareMenuOpen} onOpenChange={toggleShareMenu}>
      <DialogContent className="sm:max-w-md ">
        <DialogHeader>
          <DialogTitle>Share link</DialogTitle>
          <DialogDescription>
            Anyone who has this link will be able to view this.
          </DialogDescription>
        </DialogHeader>
        <SocialShare text="Open it   " />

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

        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button type="button" className="bg-red-100 text-red-600">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ShareDiv;
