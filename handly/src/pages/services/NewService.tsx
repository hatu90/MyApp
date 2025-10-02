import { useState } from "react";
import Timeslot from "@/components/Timeslot";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

import { Link, useParams, useNavigate } from "react-router";
import Service from "@/services/Service";
import { ServiceMode, type TimeSlot } from "@/entities";
import { GroupBox } from "@/components/GroupBox";
import ServiceForm, { CATEGORY_OPTIONS, type IServiceInfo } from "./components/ServiceForm";

export default function NewService() {
  const { retailerId } = useParams();
  const navigate = useNavigate();
  const [newService, setNewService] = useState<IServiceInfo>({
    name: "",
    description: "",
    price: 0,
    categoryId: "",
    mode: ServiceMode.STORE,
  });
  const { name, description, price, categoryId } = newService;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeSlots, setTimeSlots] = useState<Array<TimeSlot>>([]);
  const [newTimeSlot, setNewTimeSlot] = useState<TimeSlot>({ start: "", end: "" });

  const updateTimeSlot = (index: number, slot: TimeSlot) => {
    const newSlots = [...timeSlots];
    newSlots[index] = { ...newSlots[index], ...slot };
    setTimeSlots(newSlots);
  };

  const addTimeSlot = () => {
    if (newTimeSlot.start && newTimeSlot.end) {
      setTimeSlots([...timeSlots, newTimeSlot]);
      setNewTimeSlot({ start: "", end: "" });
    }
  };

  async function handleSave() {
    setLoading(true);
    setError("");
    try {
      if (!retailerId) throw new Error("Missing retailerId");
      // Add required fields for service entity
      const selectedCategory = CATEGORY_OPTIONS.find(c => c.id === categoryId);
      const service = await Service.instance.data.service.create({
        retailerId,
        name,
        description,
        price,
        timeSlots,
        retailerName: "", // TODO: set actual retailer name if needed
        categoryName: selectedCategory?.name || "",
        categoryId: selectedCategory?.id || "",
        mode: ServiceMode.STORE, // TODO: set actual mode if needed
      });
      navigate(`/services/${service.id}`);
    } catch (err: any) {
      setError(err.message || "Failed to create service");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Link to={retailerId ? `/retailers/${retailerId}` : "/retailers"} className="text-sm">
        &lt; Back to retailer
      </Link>
      <h2 className="text-2xl font-bold mt-6">New service</h2>
      <GroupBox title="Service Information">
        <ServiceForm 
          value={newService} 
          onChange={setNewService} 
        />
      </GroupBox>
      <GroupBox title="Availability">
        <div className="flex items-end gap-4 flex-wrap content-start">
          <Timeslot
            labelled
            onChange={(value) => setNewTimeSlot(value)}
            timeSlot={newTimeSlot}
          />
          <Button onClick={addTimeSlot}>
            Add
          </Button>
        </div>
        <Separator className="mt-4" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mt-4">
          {
            timeSlots.map((slot, index) => (
              <div key={index} className="flex items-center gap-4 flex-wrap content-start">
                <Timeslot timeSlot={slot} onChange={(value) => updateTimeSlot(index, value)} />
                <Button size="icon" variant="destructive">
                  <Trash2 size={16} />
                </Button>
              </div>
            ))
          }
        </div>
      </GroupBox>
      {error && <div className="text-red-500 my-2 text-sm">{error}</div>}
      <div className="flex mt-4 justify-end">
        <Button onClick={handleSave} disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
      </div>
    </>
  );
}