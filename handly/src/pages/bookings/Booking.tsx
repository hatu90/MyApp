// Simple resource card component
import { GroupBox } from "@/components/GroupBox";
import TimeslotView from "@/components/TimeslotView";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/datepicker";
import { Separator } from "@/components/ui/separator";

import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import Service from "@/services/Service";

import { BookingStatusEnum, type Resource, type Retailer, type Service as ServiceType, type TimeSlot } from "@/entities";
import ResourceCard from "@/components/ResourceCard";
import Loading from "@/components/Loading";
import { useAuth } from "@/contexts/AuthProvider";
import UserInformationDialog from "@/components/UserInformationDialog";
import dayjs from "dayjs";


export default function Booking() {
  const { serviceId } = useParams();
  const [service, setService] = useState<ServiceType | null>(null);
  const [retailer, setRetailer] = useState<Retailer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [date, setDate] = useState<Date>(new Date());
  const [resources, setResources] = useState<Array<Resource>>([]);
  const [selectedResourceIds, setSelectedResourceIds] = useState<Array<string>>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [bookedTimeSlots, setBookedTimeSlots] = useState<TimeSlot[]>([]);
  const navigation = useNavigate();

  const { user } = useAuth();

  const dateStr = dayjs(date).format("YYYY-MM-DD");

  useEffect(() => {
    async function fetchAvailableTimeSlots() {
      setLoading(true);
      setError("");

      try {
        const slots = await Service.instance.data.booking.getBookedTimeslots(serviceId!, dateStr);
        setBookedTimeSlots(slots);

        if (slots.some(s => selectedTimeSlot && s.start === selectedTimeSlot.start && s.end === selectedTimeSlot.end)) {
          setSelectedTimeSlot(null);
        }
      } catch (err: any) {
        setError(err.message || "Failed to load available time slots");
      } finally {
        setLoading(false);
      }
    }

    fetchAvailableTimeSlots();
  }, [serviceId, dateStr]);

  useEffect(() => {
    async function fetchService() {
      setLoading(true);
      setError("");
      try {
        const s = await Service.instance.data.service.getById(serviceId!);
        setService(s);
        const res = await Service.instance.data.resource.getByServiceId(serviceId!);
        setResources(res);
      } catch (err: any) {
        setError(err.message || "Failed to load service");
      } finally {
        setLoading(false);
      }
    }
    if (serviceId) fetchService();
  }, [serviceId]);

  const retailerId = service?.retailerId;

  useEffect(() => {
    async function fetchRetailer() {
      if (!retailerId) return;
      try {
        const r = await Service.instance.data.retailer.getById(retailerId);
        setRetailer(r);
      }
      catch (err: any) {
        console.error("Failed to load retailer", err);
      }
    }
    if (retailerId) fetchRetailer();
  }, [retailerId]);

  function handleToggleResource(resourceId: string) {
    setSelectedResourceIds((prev) =>
      prev.includes(resourceId)
        ? prev.filter((id) => id !== resourceId)
        : [...prev, resourceId]
    );
  }

  const isMissingSelection = (
    resources.length > 0 &&
    selectedResourceIds.length === 0
  ) || !selectedTimeSlot;

  const handleBook = async () => {
    if (isMissingSelection) {
      return;
    }

    if (!user) {
      setDialogOpen(true);
    } else {
      await Service.instance.data.booking.create({
        serviceId: service?.id!,
        retailerId: service?.retailerId!,
        resourceIds: selectedResourceIds,
        date: dateStr,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        start: selectedTimeSlot?.start,
        end: selectedTimeSlot?.end,
        status: BookingStatusEnum.PENDING,
      });
      navigation("/upcomings");
    }
  }

  const onSubmit = async ({ name, phone }: { name: string; phone: string }) => {
    if (isMissingSelection) return;

    await Service.instance.data.booking.create({
      serviceId: service?.id!,
      retailerId: service?.retailerId!,
      resourceIds: selectedResourceIds,
      date: dateStr,
      userName: name,
      userPhone: phone,
      start: selectedTimeSlot?.start,
      end: selectedTimeSlot?.end,
      status: BookingStatusEnum.PENDING,
    });

    setDialogOpen(false);
  }

  if (loading) {
    return (
      <Loading />
    );
  }

  if (error) {
    return <div className="my-8 text-center text-red-500">{error}</div>;
  }


  return (
    <div className="flex flex-col pb-10 overflow-y-auto hide-scrollbar">
      <h2 className="text-2xl font-bold">Booking</h2>
      <div className="mt-6">
        <div className="flex justify-between">
          <div>
            <h3 className="text-xl font-semibold">{service?.name || "Service name"}</h3>
            <p>{service?.description || "Service description"}</p>
            <p>Price: <strong className="text-lg primary">{service?.price != null ? `$${service.price}` : "$100"}</strong></p>
          </div>
          <Button onClick={handleBook} disabled={isMissingSelection}>Book</Button>
        </div>
        {
          resources.length > 0 && (
            <GroupBox title="Resources">
              {
                resources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    name={resource.name}
                    price={resource.price}
                    selected={selectedResourceIds.includes(resource.id)}
                    onClick={() => handleToggleResource(resource.id)}
                  />
                ))
              }
            </GroupBox>
          )
        }
        <GroupBox title="Time">
          <DatePicker
            label="Date"
            date={date}
            onChangeDate={setDate}
            minDate={new Date()}
          />
          <Separator />
          <div className="flex flex-wrap gap-2 mt-2">
            {
              service?.timeSlots?.map((slot) => (
                <TimeslotView
                  key={slot.start}
                  start={slot.start}
                  end={slot.end}
                  selected={selectedTimeSlot?.start === slot.start && selectedTimeSlot?.end === slot.end}
                  onSelect={(start, end) => setSelectedTimeSlot({ start, end })}
                  disabled={bookedTimeSlots.some(b => b.start === slot.start && b.end === slot.end)}
                />
              ))
            }
          </div>
        </GroupBox>
        <GroupBox title="Retailer information" contentClassName="gap-1">
          <h3 className="text-lg font-semibold">{retailer?.name}</h3>
          <p>{retailer?.description}</p>
          <p>Location: <strong>{retailer?.address || "N/A"}</strong></p>
          <p>Contact: <strong>{retailer?.phone || "N/A"}</strong></p>
          <div className="flex mt-4 justify-end">
            <Link to={`/retailers/${retailer?.id}/view`}>
              <Button>View Details</Button>
            </Link>
          </div>
        </GroupBox>
        {
          isMissingSelection && (
            <div className="mt-2">
              <p className="text-sm text-red-500">Please select at least one resource and a time slot to proceed with the booking.</p>
            </div>
          )
        }
      </div>
      <div className="flex mt-4 justify-end">
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigation(-1)}>Cancel</Button>
          <Button onClick={handleBook} disabled={isMissingSelection}>Book</Button>
        </div>
      </div>
      <UserInformationDialog
        onSubmit={onSubmit}
        open={dialogOpen}
        onCancel={() => setDialogOpen(false)}
        onOpenChange={(willOpen) => setDialogOpen(willOpen)}
      />
    </div>
  );
}
