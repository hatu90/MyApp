"use client";

import { useState } from "react";
import { addDays, format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar"; // shadcn calendar
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react";

export default function DayNavigation({ date, onChange }: { date: Date; onChange: (d: Date) => void }) {
  const [open, setOpen] = useState(false);

  const goPrev = () => onChange(addDays(date, -1));
  const goNext = () => onChange(addDays(date, 1));
  const goToday = () => onChange(new Date());

  return (
    <div className="flex items-center justify-between px-2 py-2 border-b dark:border-gray-800">
      {/* Left: navigation buttons */}
      <div className="flex items-center gap-1 md:gap-2">
        <Button variant="outline" size="icon" onClick={goPrev}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={goNext}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button variant="secondary" onClick={goToday}>
          Today
        </Button>
      </div>

      {/* Right: date display + calendar picker */}
      <div className="flex items-center gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{format(date, "EEE, MMM d, yyyy")}</span>
              <span className="sm:hidden">{format(date, "MMM d")}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(d) => {
                if (d) onChange(d);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
