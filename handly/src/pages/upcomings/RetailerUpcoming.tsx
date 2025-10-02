import DayNavigation from "@/components/DayNavigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthProvider";
import Service from "@/services/Service";
import dayjs from "dayjs";
import Loading from "@/components/Loading";


function DayView({ events }: { events: any[] }) {
  const scale = 60;       // desktop: 1h = 60px
  const mobileScale = 40; // mobile: 1h = 40px

  return (
    <div className="flex mt-4">
      {/* Time Column */}
      <div className="w-14 md:w-20 relative">
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full text-[10px] md:text-xs text-gray-500 text-right pr-1"
            style={{ top: i * (window.innerWidth < 640 ? mobileScale : scale) }}
          >
            {i}:00
          </div>
        ))}
      </div>

      {/* Events Column */}
      <div className="flex-1 relative border-l border-gray-200 dark:border-gray-700 h-[1440px] md:h-[1440px] sm:h-[960px]">
        {/* horizontal grid lines */}
        {Array.from({ length: 24 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 w-full border-t border-gray-100 dark:border-gray-800"
            style={{ top: i * (window.innerWidth < 640 ? mobileScale : scale) }}
          />
        ))}

        {/* Events */}
        {events.map((event) => {
          const currentScale = window.innerWidth < 640 ? mobileScale : scale;
          const top = getTop(event.start, currentScale);
          const height = getTop(event.end, currentScale) - top;

          return (
            <div
              key={event.id}
              className={`${event.color || "bg-blue-500"} absolute left-1 right-2 md:left-2 md:right-4 rounded-lg p-1.5 md:p-2 text-white text-[10px] md:text-xs shadow-md`}
              style={{ top, height }}
            >
              <div className="font-semibold truncate">{event.service}</div>
              <div className="opacity-90">{event.start} – {event.end}</div>
              <div className="flex items-center gap-1 mt-1">
                <Avatar className="h-5 w-5 md:h-6 md:w-6">
                  <AvatarImage src={event.user?.avatar} alt={event.user?.name} />
                  <AvatarFallback>{event.user?.name?.[0]}</AvatarFallback>
                </Avatar>
                <span className="truncate">{event.user?.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// helper to convert time → pixel position
function getTop(time: string, scale = 60) {
  const [h, m] = time.split(":").map(Number);
  return h * scale + (m / 60) * scale;
}


export default function Scheduler() {
  const { user } = useAuth();
  const [date, setDate] = useState(new Date());
  const [retailers, setRetailers] = useState<any[]>([]);
  const [selectedRetailer, setSelectedRetailer] = useState<string>("");
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const dateStr = dayjs(date).format("YYYY-MM-DD");

  // Load retailers for this user
  useEffect(() => {
    async function fetchRetailers() {
      if (!user) return;
      setLoading(true);
      try {
        // Use getByAccountId for retailers
        const r = await Service.instance.data.retailer.getByAccountId(user.id);
        console.log(r)
        setRetailers(r);
        if (r.length > 0 && !selectedRetailer) setSelectedRetailer(r[0].id);
      } catch {
        setRetailers([]);
      } finally {
        setLoading(false);
      }
    }
    fetchRetailers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Load events for selected retailer and date
  useEffect(() => {
    async function fetchEvents() {
      if (!selectedRetailer) return setEvents([]);
      setLoading(true);
      try {
        // Use getByRetailerId with retailerId and date
        const bookings = await Service.instance.data.booking.getByRetailerId(selectedRetailer, dateStr);
        setEvents(
          bookings.map((b: any) => ({
            id: b.id,
            service: b.serviceName || b.serviceId,
            category: b.category || "",
            start: b.startTime || "10:00",
            end: b.endTime || "11:00",
            user: b.user || { name: "-", avatar: undefined },
            color: "bg-blue-500",
          }))
        );
      } catch {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [selectedRetailer, date]);

  return (
    <div className="flex flex-col max-h-full">
      <h2 className="text-lg font-semibold mb-4">Upcomings</h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-2 items-center">
        <DayNavigation date={date} onChange={setDate} />
        <Select value={selectedRetailer} onValueChange={setSelectedRetailer}>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Select retailer" />
          </SelectTrigger>
          <SelectContent>
            {retailers.map((r) => (
              <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1 overflow-auto">
        {loading ? (
          <Loading />
        ) : (
          <DayView events={events} />
        )}
      </div>
    </div>
  );
}