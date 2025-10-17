import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const data = [
  { label: "CSE", opening: 1000, closing: 4500 },
  { label: "ECE", opening: 4000, closing: 7200 },
  { label: "EEE", opening: 6000, closing: 8500 },
  { label: "Mechanical", opening: 9000, closing: 11000 },
  { label: "Civil", opening: 11000, closing: 13000 },
  { label: "Biotech", opening: 14000, closing: 15000 },
];

const maxValue = Math.max(...data.map((d) => Math.max(d.opening, d.closing)));

const Chart = () => {
  return (
    <div className="w-full p-3  rounded-lg bg-white ">
        <h3 className="text-lg font-raleway font-bold">
          NIT Patna Cutoff 2024
        </h3>

        <p className="text-sm text-[var(--muted-color)] mb-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec nec quam
          facilisis, varius nunc id, luctus ligula.
        </p>
      <div className="flex justify-center mb-3 gap-8">
        <p className="flex items-center  gap-2 text-xs text-indigo-500 font-bold font-raleway">
          <button className="w-3 aspect-square bg-indigo-500 "></button> Opening
          Rank
        </p>
        <p className="flex items-center  gap-2 text-xs text-purple-500 font-bold font-raleway">
          <button className="w-3 aspect-square bg-purple-500 "></button> Closing
          Rank
        </p>
      </div>

      <div className="flex flex-col space-y-4">
        {data.map((branch) => (
          <div key={branch.label} className="flex items-center space-x-2">
            {/* Branch Label */}
            <div className="w-20 text-sm font-medium">{branch.label}</div>

            {/* Opening Rank Bar */}
            <div className="flex-1 bg-gray-200 h-5 rounded">
              <div
                className="bg-indigo-500 h-5 rounded"
                style={{
                  width: `${(branch.opening / maxValue) * 100}%`,
                }}
              ></div>
            </div>
            <div className="w-16 text-sm text-right">{branch.opening}</div>

            {/* Closing Rank Bar */}
            <div className="flex-1 bg-gray-200 h-5 rounded">
              <div
                className="bg-purple-500 h-5 rounded"
                style={{
                  width: `${(branch.closing / maxValue) * 100}%`,
                }}
              ></div>
            </div>
            <div className="w-16 text-sm text-right">{branch.closing}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chart;