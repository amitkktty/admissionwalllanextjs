"use client";
import { useState } from "react";
import Stories from "react-insta-stories";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const StoryTest = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const stories = [
    {
      url: "https://videos.pexels.com/video-files/30603114/13103090_360_640_30fps.mp4",
      type: "video",
      seeMore: ({ close }) => (
        <div className="p-4 text-center absolute bottom-0 left-0 right-0 w-full bg-black text-white">
          <p>Check out more details:</p>
          <a
            href="https://images.pexels.com/photos/7180854/pexels-photo-7180854.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-400"
          >
            Click here
          </a>
          <br />
          <button onClick={close} className="mt-2 p-2 bg-gray-700 rounded">
            Close
          </button>
        </div>
      ),
    },
    {
      url: "https://images.pexels.com/photos/29319296/pexels-photo-29319296/free-photo-of-detail-of-vatican-city-ceiling-frescos-with-art.jpeg",
      type: "image",
      seeMore: ({ close }) => (
        <div className="p-4 text-center bg-black text-white">
          <p>Check out more details:</p>
          <a
            href="https://images.pexels.com/photos/7180854/pexels-photo-7180854.jpeg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-400"
          >
            Click here
          </a>
          <br />
          <button onClick={close} className="mt-2 p-2 bg-gray-700 rounded">
            Close
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <div className="relative w-[320px] h-[580px] overflow-hidden rounded-2xl shadow-lg">
        <Stories
          stories={stories}
          defaultInterval={5000}
          width={320}
          height={580}
          isPaused={!isPlaying}
          onStoryEnd={() =>
            setCurrentIndex((prev) => Math.min(prev + 1, stories.length - 1))
          }
          onStoryStart={(index) => setCurrentIndex(index)}
          onPause={() => setIsPlaying(false)}
          onResume={() => setIsPlaying(true)}
        />
        {/* Navigation Arrows */}
        <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setCurrentIndex((prev) => Math.max(prev - 1, 0))
            }
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </div>
        <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setCurrentIndex((prev) => Math.min(prev + 1, stories.length - 1))
            }
          >
            <ArrowRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoryTest;
