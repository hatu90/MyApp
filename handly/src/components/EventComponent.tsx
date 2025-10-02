import { MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type {  Booking, Service as ServiceType, Retailer } from "@/entities";
import { useEffect, useState } from "react";
import Service from "@/services/Service";


export default function EventCard({ booking }: { booking: Booking }) {
  const date = new Date(booking.date);
  const [service, setService] = useState<ServiceType | null>(null);
  const [retailer, setRetailer] = useState<Retailer | null>(null);

  const serviceId = booking.serviceId;
  const retailerId = booking.retailerId;

  useEffect(() => {
    Service.instance.data.service.getById(serviceId)
      .then(setService)
      .catch(() => setService(null));
  }, [serviceId]);

  useEffect(() => {
    Service.instance.data.retailer.getById(retailerId)
      .then(setRetailer)
      .catch(() => setRetailer(null));
  }, [retailerId]);



  return (
    <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg rounded-2xl p-4">
      <CardContent className="flex items-start gap-4">
        {/* Date Section */}
        <div className="flex flex-col items-center justify-center bg-white text-indigo-600 rounded-xl px-3 py-2">
          <span className="text-xs uppercase">{date.toLocaleString("default", { month: "short" })}</span>
          <span className="text-3xl font-bold">{date.getDate()}</span>
          <span className="text-sm">{date.toLocaleString("default", { weekday: "short" })}</span>
        </div>

        {/* Details Section */}
        <div className="flex flex-col flex-1">
          {/* Title + Category */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{service?.name}</h3>
            <Badge variant="secondary" className="bg-white/20 text-white">
              {service?.categoryName}
            </Badge>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1 text-sm opacity-90 mt-1">
            <MapPin size={14} /> {retailer?.address}
          </div>

          {/* Time */}
          <div className="flex items-center gap-1 text-sm opacity-90">
            <Clock size={14} /> {booking.start} - {booking.end}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
