const RecentPlacedCard = () => {
  const offers = [
    {
      company: "HCL, Bengaluru",
      role: "Software Company",
      salary: "₹11 LPA",
      image: "https://i.imgur.com/C2J7W2w.png",
    },
    {
      company: "Dell",
      role: "Software Company",
      salary: "₹14 LPA",
      image: "https://i.imgur.com/vN417lD.jpg",
    },
    {
      company: "Microsoft",
      role: "Software Company",
      salary: "₹9.8 LPA",
      image: "https://i.imgur.com/Z5Yq2Zf.jpg",
    },
    {
      company: "KFC",
      role: "Software Company",
      salary: "₹10 LPA",
      image: "https://i.imgur.com/C2J7W2w.png",
    },
  ];
  return (
    <div className="py-3 px-2 my-5 rounded-lg bg-[var(--college-card-bg-color)]">
      <h3 data-aos='fade-right' className="text-lg font-raleway font-bold px-2">
        Recently Placed Students
      </h3>
      <div>
        {offers.map((offer, index) => (
          <div data-aos='fade-right' key={index} className="flex my-3 justify-between items-center bg-gradient-to-r border from-white to-gray-100  px-2 py-3  rounded-lg ">
            <div className="flex items-center gap-2 justify-center">
              <div>
                <img loading="lazy"
                  src="https://via.placeholder.com/150"
                  alt="Placed Student"
                  className="w-16 h-16 rounded-full border-4 border-white shadow-md"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h4 className="text-lg font-raleway font-bold text-gray-800">
                  Student Name
                </h4>
                <p className="text-sm text-[var(--muted-color)]">
                  Department, University
                </p>
              </div>
            </div>
            <div className=" font-raleway font-semibold leading-7">
              <p>Company: HCL, Bengaluru</p>
              <p>Role: Software Company</p>
            </div>
            <h3 className=" text-5xl font-bold">
              10
              <span className="text-sm text-[var(--active-color)] underline">
                LPA
              </span>
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPlacedCard;
