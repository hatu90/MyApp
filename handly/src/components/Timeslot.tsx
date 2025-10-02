import { LabledInput } from "./ui/input";

export default function Timeslot({
  className,
  labelled,
  onChange,
  timeSlot
}: {
  className?: string,
  labelled?: boolean,
  onChange?: (value: { start: string; end: string }) => void,
  timeSlot: { start: string; end: string }
}) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <LabledInput
        label={labelled ? "Start" : undefined}
        type="time"
        name="start"
        className="sm:w-unset max-w-[120px]"
        value={timeSlot?.start}
        onChange={(e) => onChange?.({ ...timeSlot, start: e.target.value })}
      />
      <LabledInput
        label={labelled ? "End" : undefined}
        type="time"
        name="end"
        className="sm:w-unset max-w-[120px]"
        onChange={(e) => onChange?.({ ...timeSlot, end: e.target.value })}
        value={timeSlot?.end}
      />
    </div>
  )
}