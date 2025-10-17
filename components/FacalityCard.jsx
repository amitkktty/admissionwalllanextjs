import { Mail, Phone, Linkedin, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const FacalityCard = ({ object }) => {
  return (
    <Card
      data-aos="fade-right"
      className="w-full overflow-hidden aspect-[16/11] md:aspect-auto relative pb-8 shadow-none border-none hover:shadow-lg  bg-white dark:bg-gray-800 transition-all ease-in-out duration-200"
    >
      <CardHeader className="bg-[var(--active-color)] flex-row justify-between items-center text-white p-4 pt-2">
        <p className="text-lg text-white">{object.designation}</p>
        <BookOpen className="h-10 w-10" />
      </CardHeader>
      <CardContent className="p-4 pb-0">
        <h2 className=" font-semibold text-[1rem] text-[var(--active-color)]">
          Name:- <span className="text-black font-normal">{object.name}</span>
        </h2>

        <p className="text-[1rem] text-black font-semibold  dark:text-gray-300 mb-3">
          <span className=" text-[var(--active-color)]">Department:-</span>{" "}
          <span className="text-black font-normal text-sm">
            {object.department}
          </span>
        </p>
        <div className="flex items-center absolute bottom-0 z-10 w-full space-x-2 py-3">
          <span className=" text-[var(--active-color)] font-semibold">Contact On :-</span>
          <div className="flex items-center space-x-3">
            {object.email && (
              <Link href={"mailto:" + object.email}>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                >
                  <Mail className="h-4 w-4" />
                </Button>
              </Link>
            )}
            {object.phone && (
              <Link href={"tel:" + object.phone}>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                >
                  <Phone className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FacalityCard;
