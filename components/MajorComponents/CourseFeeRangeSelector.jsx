"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";

export default function CourseFeeRangeSelector({ data, onChange }) {
  const [minMax, setMinMax] = useState({ min: 0, max: 0 });
  const [range, setRange] = useState({ min: 0, max: 0 });
  const [hasInteracted, setHasInteracted] = useState(false);

  // Use ref to store onChange to avoid dependency issues
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Memoize the min/max calculation to prevent unnecessary recalculations
  const calculatedMinMax = useMemo(() => {
    if (!data?.length) return { min: 0, max: 0 };
    
      const allRanges = data.map((item) => item.name.split("-").map(Number));
      const flatValues = allRanges.flat();
      const min = Math.min(...flatValues);
      const max = Math.max(...flatValues);
    return { min, max };
  }, [data]);

  // Set minMax only when calculatedMinMax changes
  useEffect(() => {
    setMinMax(calculatedMinMax);
    setRange(calculatedMinMax);
    setHasInteracted(false);
  }, [calculatedMinMax]);

  // Call onChange directly without creating a callback
  useEffect(() => {
    if (onChangeRef.current) {
      if (hasInteracted) {
        onChangeRef.current(`${range.min}-${range.max}`);
      } else {
        onChangeRef.current("");
      }
    }
  }, [range, hasInteracted]);

  const handleMinChange = useCallback((e) => {
    const value = Number(e.target.value);
    setRange((prev) => {
      // If new min is higher than current max, set max to min
      if (value > prev.max) {
        return { min: value, max: value };
      }
      return { ...prev, min: value };
    });
      setHasInteracted(true);
  }, []);

  const handleMaxChange = useCallback((e) => {
    const value = Number(e.target.value);
    setRange((prev) => {
      // If new max is lower than current min, set min to max
      if (value < prev.min) {
        return { min: value, max: value };
      }
      return { ...prev, max: value };
    });
      setHasInteracted(true);
  }, []);

  const getTrackStyle = useCallback(() => {
    const left = ((range.min - minMax.min) / (minMax.max - minMax.min)) * 100;
    const right =
      100 - ((range.max - minMax.min) / (minMax.max - minMax.min)) * 100;
    return { left: `${left}%`, right: `${right}%` };
  }, [range, minMax]);

  // Calculate step value based on range
  const stepValue = useMemo(() => {
    const range = minMax.max - minMax.min;
    if (range <= 100000) return 1000;
    if (range <= 500000) return 5000;
    return 10000;
  }, [minMax]);

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Select Course Fee Range</h2>
      <div className="relative h-10 flex items-center">
        <div className="relative w-full h-2 bg-gray-200 rounded-md">
          <div
            className="absolute h-2 bg-indigo-500 rounded-md"
            style={getTrackStyle()}
          ></div>
        </div>
        <input
          type="range"
          min={minMax.min}
          max={minMax.max}
          step={stepValue}
          value={range.min}
          onChange={handleMinChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer"
          style={{
            background: 'transparent',
            pointerEvents: 'auto',
            zIndex: 20
          }}
        />
        <input
          type="range"
          min={minMax.min}
          max={minMax.max}
          step={stepValue}
          value={range.max}
          onChange={handleMaxChange}
          className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer"
          style={{
            background: 'transparent',
            pointerEvents: 'auto',
            zIndex: 10
          }}
        />
      </div>
      <div className="flex justify-between mt-4 text-sm font-medium">
        <span>₹{range.min.toLocaleString()}</span>
        <span>₹{range.max.toLocaleString()}</span>
      </div>
      
      {/* Add custom styles for range inputs */}
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #6366f1;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          z-index: 30;
        }
        
        input[type="range"]::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #6366f1;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        
        input[type="range"]::-webkit-slider-track {
          background: transparent;
        }
        
        input[type="range"]::-moz-range-track {
          background: transparent;
        }
      `}</style>
    </div>
  );
}
