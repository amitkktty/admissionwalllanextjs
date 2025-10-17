import { Check, ChevronDown } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useState } from "react";

const SelectTest = ({ courses, fn, isSm = false, selectedValue }) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover className="w-full" open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <p className="w-full flex justify-between">
          {selectedValue
            ? courses.find((course) => course.value === selectedValue)?.label
            : "Select Course..."}
          <ChevronDown className="opacity-50" />
        </p>
      </PopoverTrigger>
      <PopoverContent
        className={`max-w-full p-0 ${isSm ? "min-w-full" : "2xl:min-w-[635px] lg:min-w-[645px]"} overflow-y-auto max-h-96`}
      >
        <Command>
          <CommandInput placeholder="Search course..." className="h-9" />
          <CommandList>
            <CommandEmpty>No course found.</CommandEmpty>
            <CommandGroup>
              {courses.map((course) => (
                <CommandItem
                  key={course.value}
                  value={course.value}
                  onSelect={(currentValue) => {
                    fn(currentValue === selectedValue ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  {course.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      selectedValue === course.value
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default SelectTest;
