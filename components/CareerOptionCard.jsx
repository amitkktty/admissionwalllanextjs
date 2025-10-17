import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const CareerOptionCard = ({object}) => {
  return (
    <Card className="w-full max-w-sm rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer">
      <CardHeader className="flex flex-row items-center gap-3">
        <Briefcase className="w-6 h-6 text-[var(--primary-color)]" />
        <CardTitle className="text-lg font-semibold">{object.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">{object.description}</p>
      </CardContent>
    </Card>
  );
};

export default CareerOptionCard;