"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import useAppStore from "@/Store/useAppStore";

const mockCollegeData = {
  "IIT Patna": {
    location: "Patna, Bihar",
    courses: ["Computer Science", "Electrical Engineering", "Mechanical Engineering"],
    fees: "₹2,00,000/year",
    placements: "90% placement rate, Avg package: ₹15 LPA",
    facilities: ["Hostel", "Library", "Sports Complex"],
  },
  "VIT": {
    location: "Vellore, Tamil Nadu",
    courses: ["Computer Science", "Civil Engineering", "Biotechnology"],
    fees: "₹1,95,000/year",
    placements: "85% placement rate, Avg package: ₹10 LPA",
    facilities: ["Hostel", "Gym", "Auditorium"],
  },
  "IIT Delhi": {
    location: "New Delhi, Delhi",
    courses: ["Mechanical Engineering", "Chemical Engineering", "Physics"],
    fees: "₹2,50,000/year",
    placements: "92% placement rate, Avg package: ₹18 LPA",
    facilities: ["Hostel", "Research Labs", "Sports Facilities"],
  },
  "NIT Trichy": {
    location: "Tiruchirappalli, Tamil Nadu",
    courses: ["Electrical Engineering", "Computer Science", "Civil Engineering"],
    fees: "₹2,10,000/year",
    placements: "88% placement rate, Avg package: ₹14 LPA",
    facilities: ["Hostel", "Library", "Gym"],
  },
  "BITS Pilani": {
    location: "Pilani, Rajasthan",
    courses: ["Computer Science", "Biotechnology", "Chemical Engineering"],
    fees: "₹3,00,000/year",
    placements: "95% placement rate, Avg package: ₹20 LPA",
    facilities: ["Hostel", "Sports Facilities", "Research Labs"],
  },
};

function CompareDrawer() {
 const {isCompareOpen,setIsCompareOpen} = useAppStore()
  const [selectedColleges, setSelectedColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isComparing, setIsComparing] = useState(false);

  const addCollege = (college) => {
    if (selectedColleges.length < 4 && !selectedColleges.includes(college)) {
      setSelectedColleges([...selectedColleges, college]);
    }
  };

  const removeCollege = (college) => {
    setSelectedColleges(selectedColleges.filter((selected) => selected !== college));
  };

  const getCollegeDetails = (college) => mockCollegeData[college];

  const filteredColleges = Object.keys(mockCollegeData).filter((college) =>
    college.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCompare = () => {
    if (selectedColleges.length > 1) {
      setIsComparing(true); // Show the comparison table
    }
  };

  const handleReset = () => {
    setIsComparing(false); // Return to selection form
    setSelectedColleges([]);
  };

  return (
    <Drawer open={isCompareOpen} onOpenChange={setIsCompareOpen}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-lg">
          <DrawerHeader>
            <DrawerTitle>Compare Colleges</DrawerTitle>
            <DrawerDescription>
              {isComparing
                ? "View the details of your selected colleges below."
                : "Select up to 4 colleges to compare details."}
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4">
            {/* Conditional Rendering for Comparison Table or Selection Form */}
            {!isComparing ? (
              <>
                {/* Search Bar */}
                <div className="mb-4">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search for colleges..."
                    className="w-full rounded-md border px-3 py-2 text-sm"
                  />
                </div>

                {/* Selected Colleges */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold">Selected Colleges:</h3>
                  <div className="space-y-2">
                    {selectedColleges.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No colleges selected.</p>
                    ) : (
                      selectedColleges.map((college) => (
                        <div
                          key={college}
                          className="flex items-center justify-between p-2 bg-gray-100 rounded"
                        >
                          <span>{college}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => removeCollege(college)}
                          >
                            ✖
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Available Colleges */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold">Available Colleges:</h3>
                  <div className="space-y-2">
                    {filteredColleges.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No colleges found.</p>
                    ) : (
                      filteredColleges.map((college) => (
                        <div
                          key={college}
                          className="flex items-center justify-between p-2 border rounded"
                        >
                          <span>{college}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => addCollege(college)}
                            disabled={
                              selectedColleges.length >= 4 ||
                              selectedColleges.includes(college)
                            }
                          >
                            +
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </>
            ) : (
              /* Comparison Table */
              <div className="mt-6">
                <h3 className="text-lg font-semibold">Comparison:</h3>
                <table className="w-full border-collapse border border-gray-200 text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-200 p-2">Feature</th>
                      {selectedColleges.map((college) => (
                        <th key={college} className="border border-gray-200 p-2">
                          {college}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["location", "courses", "fees", "placements", "facilities"].map(
                      (feature) => (
                        <tr key={feature}>
                          <td className="border border-gray-200 p-2 capitalize">
                            {feature}
                          </td>
                          {selectedColleges.map((college) => (
                            <td key={college} className="border border-gray-200 p-2">
                              {Array.isArray(getCollegeDetails(college)[feature])
                                ? getCollegeDetails(college)[feature].join(", ")
                                : getCollegeDetails(college)[feature]}
                            </td>
                          ))}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <DrawerFooter>
            {isComparing ? (
              <Button onClick={handleReset} variant="outline">
                Reset
              </Button>
            ) : (
              <Button
                onClick={handleCompare}
                disabled={selectedColleges.length < 2}
              >
                Compare
              </Button>
            )}
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export default CompareDrawer;
