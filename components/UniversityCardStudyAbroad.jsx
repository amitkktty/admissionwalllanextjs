import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import Link from "next/link";
import { formatString } from "@/app/helperFuncions";

const UniversityCardStudyAbroad = ({ object }) => {
  return (
    <Card className=" overflow-hidden rounded-md">
      <div className="relative">
        <img loading="lazy"
          src={
            "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHVuaXZlcnNpdHl8ZW58MHx8MHx8fDA%3D"
          }
          alt={object.name}
          height={250}
          className="w-full h-48 object-cover"
        />
        <Badge className="absolute top-1 left-1 hover:bg-[var(--active-color)] bg-[var(--active-color)] text-white px-3 py-1 rounded-full shadow-md">
          #{object.ranking}
        </Badge>
        <p className="absolute bottom-1 rounded-md left-1 text-lg font-bold bg-[#ffffffdc] px-1 text-[var(--active-color)]">
          {object.country}
        </p>
      </div>
      <div className=" px-2">
        <h2 className="text-lg font-bold">{object.name}</h2>
        <p className="text-sm text-[var(--muted-color)] mt-1">
          {object.description}
        </p>
        <div className="flex justify-center">
        <Link href={`/universities/${object.id+'-'+formatString(object.name)}`} className=" my-3 capitalize flex items-center cursor-pointer hover:shadow-md hover:shadow-[var(--active-color)] gap-2 bg-[var(--active-color)] text-white text-sm py-2 px-4 rounded-sm">
          explore University <MdOutlineArrowForwardIos />
        </Link>
        </div>
      </div>
    </Card>
  );
};

export default UniversityCardStudyAbroad;
