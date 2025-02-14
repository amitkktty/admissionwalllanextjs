'use client'

import { useEffect, useState } from "react";
import TypeWritterEffect from "./TypeWritterEffect";

const TypeWritterLoader = () => {
    const [docLoaded, setDocLoaded] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      setDocLoaded(true);
      return;
    }

    const onLoad = () => setDocLoaded(true);
    window.addEventListener("load", onLoad);

    return () => window.removeEventListener("load", onLoad);
  }, []);

  if(docLoaded) return null;
  return (
    <div className=" fixed  w-screen h-screen flex justify-center items-center overflow-hidden bg-[#fffffff8] z-[86586524]" >
      <TypeWritterEffect/>
    </div>
  );
};

export default TypeWritterLoader;
