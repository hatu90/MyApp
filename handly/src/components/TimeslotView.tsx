import { Button } from "./ui/button";

export default function TimeslotView(
  { 
    start, 
    end, 
    selected, 
    onSelect,
    disabled  
  }: { 
    start: string; 
    end: string; 
    selected: boolean; 
    onSelect: (start: string, end: string) => void;
    disabled?: boolean;
  }) {

  return (
    <Button
      onClick={() => onSelect(start, end)}
      variant={selected ? "default" : "outline"}
      className="w-fit"
      disabled={disabled}
    >
      {start} - {end}
    </Button>
  )
}