import EventComponent from "@/components/EventComponent";
import Loading from "@/components/Loading";
import { useAuth } from "@/contexts/AuthProvider";
import type { Booking } from "@/entities";
import Service from "@/services/Service";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

export default function UserUpcoming() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchUpcomingBookings() {
      if (!user) {
        setBookings([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");
      try {
        const fromDate = dayjs(new Date());
        const ups = await Service.instance.data.booking.getUpcomingByUserId(
          user.id, 
          fromDate.format('YYYY-MM-DD')
      );
        setBookings(ups);
      } catch (err: any) {
        setError(err.message || "Failed to load upcoming bookings");
      } finally {
        setLoading(false);
      }
    }
    fetchUpcomingBookings();
  }, [user]);

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  if (bookings.length === 0) {
    return <div className="p-4">No upcoming bookings found.</div>
  }
  

  return (
    <div className="flex flex-col gap-4 p-4 min-h-0 overflow-y-auto">
      {
        bookings.map((booking) => (
          <EventComponent
            key={booking.id}
            booking={booking}
          />
        ))
      }
    </div>
  )
}