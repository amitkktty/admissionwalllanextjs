"use client";
import useAppStore from "@/Store/useAppStore";
import StoryTest from "../test/StoryTest";

const VisualStories = () => {
  const { toggleStoryOpen, isStoryOpen, storyCurrenIndex, setStoryIndex } =
    useAppStore();
  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      stories: [
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/30603114/13103090_360_640_30fps.mp4",
          duration: 15000,
        },
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/4524595/4524595-sd_640_360_25fps.mp4",
          duration: 10000,
        },
      ],
    },
    {
      id: 2,
      name: "Priya Patel",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      stories: [
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/3833491/3833491-sd_360_640_30fps.mp4",
          duration: 10000,
        },
        {
          type: "video",
          duration: 6000,
          url: "https://videos.pexels.com/video-files/4019207/4019207-sd_640_360_30fps.mp4",
        },
      ],
    },
    {
      id: 3,
      name: "Amit Verma",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      stories: [
        {
          duration: 30000,
          type: "video",
          url: "https://videos.pexels.com/video-files/4010941/4010941-sd_640_360_25fps.mp4",
        },
      ],
    },
    {
      id: 4,
      name: "Neha Gupta",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      stories: [
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/4584408/4584408-sd_640_360_30fps.mp4",
          duration: 12000,
        },
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/5076882/5076882-sd_640_360_30fps.mp4",
          duration: 8000,
        },
      ],
    },
    {
      id: 5,
      name: "Vikram Singh",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
      stories: [
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/2991839/2991839-sd_640_360_30fps.mp4",
          duration: 9000,
        },
      ],
    },
    {
      id: 6,
      name: "Sanya Mehta",
      avatar: "https://randomuser.me/api/portraits/women/6.jpg",
      stories: [
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/2893945/2893945-sd_640_360_30fps.mp4",
          duration: 11000,
        },
        {
          type: "video",
          url: "https://videos.pexels.com/video-files/3974942/3974942-sd_640_360_30fps.mp4",
          duration: 14000,
        },
      ],
    },
   
  ];

  function handleClick(index) {
    setStoryIndex(index);
    toggleStoryOpen();
  }

  return (
    <div className=" px-2 py-3 bg-white rounded-md">
      <h3  className="text-xl mb-3 font-semibold ">Visual Stories</h3>
      <div className=" mb-5 flex gap-3  flex-wrap">
        {users.map((u, index) => (
          <div className=" flex-1 cursor-pointer group transition-all ease-in-out duration-200" onClick={() => handleClick(index)} key={index}>
            <div className=" rounded-md overflow-hidden relative w-[160px] h-[200px] ">
              <img
                className=" absolute top-0 object-cover transition-all ease-in-out duration-200 group-hover:scale-110 left-0 size-full"
                src={u.avatar}
                alt={u.name}
              />
              <div class="bg-gradient-to-t from-[#ffffffbb] group-hover:from-[var(--active-color)] to-transparent blur-sm absolute size-full transition-all ease-in-out duration-200"></div>
              <div className=" absolute w-full flex justify-center bottom-0 text-[var(--active-color)] group-hover:text-white transition-all ease-in-out duration-200">
                <h3 className=" font-semibold text-center">{u.name}</h3>
              </div>
            </div>
          </div>
        ))}

        {isStoryOpen && <StoryTest object={users} />}
      </div>
    </div>
  );
};

export default VisualStories;
