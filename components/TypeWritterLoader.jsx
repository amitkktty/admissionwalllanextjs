"use client";

import { useEffect, useState } from "react";

const TypeWritterLoader = () => {
  const [docLoaded, setDocLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => Math.min(oldProgress + 2, 95));
    }, 100);

    const onLoad = () => {
      setProgress(100);
      setTimeout(() => setDocLoaded(true), 300);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (docLoaded) return null; 

  return (
    <div className="fixed w-screen h-screen flex flex-col justify-center items-center overflow-hidden bg-white z-[9999]">
      <div className="Acard">
        <div className="Aloader">
          <p>Loading</p>
          <div className="Awords">
            <span className="Aword">colleges</span>
            <span className="Aword">courses</span>
            <span className="Aword">exams</span>
            <span className="Aword">reviews</span>
            <span className="Aword">admission</span>
          </div>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="-mt-4 rounded-md w-[250px] max-w-[80%] relative h-3 bg-green-200">
        <div
          style={{ width: `${progress}%` }}
          className="absolute h-full top-0 rounded-md left-0 bg-[var(--active-color)] transition-all duration-300"
        ></div>
      </div>
    </div>
  );
};

export default TypeWritterLoader;
