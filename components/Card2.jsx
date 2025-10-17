import SmButton from "./SmButton";

const Card2 = ({img,detail}) => {
  
  return (
    <div className="group flex-1 shadow-xl hover:shadow-2xl relative overflow-hidden h-72 w-full md:w-64 bg-sky-100 rounded-xl">
      <div className="absolute w-[80%] h-64 bg-gray-300 z-10 top-4 left-4 opacity-50 rounded-2xl blur duration-300 group-hover:blur-none [transform:rotate3d(1_,-1,_1,_30deg)] duration-500 group-hover:[transform:rotate3d(1_,-1,_1,_0deg)]" />
      
      <div className="absolute w-[80%] h-64 z-10 top-4 left-4 p-3 rounded-2xl flex flex-col justify-end items-start gap-4 [transform:rotate3d(1_,-1,_1,_30deg)] duration-500 group-hover:[transform:rotate3d(1_,-1,_1,_0deg)]">
        
        <span className="text-red-800 text-2xl font-extrabold">
            <img loading="lazy" src={img} alt="" className="h-12 rounded-full" />
        </span>
        <p className="text-gray-800 overflow-hidden text-sm font-bold">
        {detail}
        </p>
        <SmButton btn={'See More'}/>
      </div>
      <svg y={0} xmlns="http://www.w3.org/2000/svg" x={0} width={100} viewBox="0 0 10 10" preserveAspectRatio="xMidYMid meet" height={100} className="fill-sky-200 w-64 h-64 absolute -bottom-20 -left-32">
        <path d="M0,5A5,5,0,1,0,5,0,5,5,0,0,0,0,5ZM8.12,5A3.12,3.12,0,1,1,5,1.88,3.12,3.12,0,0,1,8.12,5Z" />
      </svg>
    </div>
  );
}

export default Card2;
