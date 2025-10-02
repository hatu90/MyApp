import { GroupBox } from "@/components/GroupBox";
import Timeslot from "@/components/Timeslot";
import { Button } from "@/components/ui/button";
import ResourceTable from "./components/ResourceTable";
import { Trash2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "react-router";
import { useParams } from "react-router";
import { useEffect, useState } from "react";
import Service from "@/services/Service";
import type { Resource } from "@/entities";
import Loading from "@/components/Loading";
import { DangerZone } from "@/components/DangerZone";
import ServiceForm, { type IServiceInfo } from "./components/ServiceForm";


export default function ServiceDetail() {
  const { serviceId } = useParams();
  const [service, setService] = useState<IServiceInfo | null>(null);
  const [retailerId, setRetailerId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeSlots, setTimeSlots] = useState<Array<{ start: string; end: string }>>([]);
  const [newTimeSlot, setNewTimeSlot] = useState<{ start: string; end: string }>({ start: "", end: "" });
  const [resources, setResources] = useState<Array<Resource>>([]);
  const navigation = useNavigate();

  useEffect(() => {
    async function fetchService() {
      setLoading(true);
      setError("");
      try {
        const s = await Service.instance.data.service.getById(serviceId!);
        setService(s);
        setRetailerId(s?.retailerId || null);
        setTimeSlots(s?.timeSlots || []);
        const rs = await Service.instance.data.resource.getByServiceId(serviceId!);
        setResources(rs);
      } catch (err: any) {
        setError(err.message || "Failed to load service");
      } finally {
        setLoading(false);
      }
    }
    if (serviceId) fetchService();
  }, [serviceId]);

  const updateTimeSlot = (index: number, slot: { start: string; end: string }) => {
    const newSlots = [...(timeSlots || [])];
    newSlots[index] = { ...newSlots[index], ...slot };
    setTimeSlots(newSlots);
  }

  const onSave = async () => {
    if (!serviceId) return;
    try {
      await Service.instance.data.service.update(serviceId, {
        ...service,
        timeSlots
      });
      alert("Service updated successfully");
    } catch (err: any) {
      alert(err.message || "Failed to update service");
    }
  }

  const onDelete = async () => {
    if (!serviceId) return;
    try {
      await Service.instance.data.service.delete(serviceId);
      // Redirect to retailers list after deletion
      navigation("/retailers");
    } catch (err: any) {
      alert(err.message || "Failed to delete service");
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <div className="my-8 text-center text-red-500">{error}</div>
  }

  if (!service) {
    return <div className="my-8 text-center text-red-500">Service not found</div>
  }

  return (
    <div className="flex flex-col max-h-full overflow-y-auto pb-10 hide-scrollbar">
      <Link to={retailerId ? `/retailers/${retailerId}` : "/retailers"} className="text-sm">
        &lt; Back to retailer
      </Link>
      <h2 className="text-2xl font-bold mt-6">Edit service</h2>
      <GroupBox title="Service Information">
        <ServiceForm
          value={service}
          onChange={setService}
        />

      </GroupBox>
      <GroupBox title="Availability">
        <div className="flex items-end gap-4 flex-wrap content-start">
          <Timeslot labelled timeSlot={newTimeSlot} onChange={setNewTimeSlot} />
          <Button>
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
      <div className="flex mt-4 justify-end">
        <Button onClick={onSave}>Save</Button>
      </div>
      <GroupBox title="Resources">
        <ResourceTable resources={resources} />
        <div className="flex mt-4 justify-center">
          <Link to={`/services/${serviceId}/resources/new`}>
            <Button>
              + Add Resource
            </Button>
          </Link>
        </div>
      </GroupBox>
      <DangerZone onDelete={onDelete} className="mt-4" />
    </div>
  );
}