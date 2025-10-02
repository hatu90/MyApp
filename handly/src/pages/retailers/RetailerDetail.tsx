

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { GroupBox } from "@/components/GroupBox";
import ServiceTable from "./components/ServiceTable";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import Service from "@/services/Service";
import Loading from "@/components/Loading";
import { DangerZone } from "@/components/DangerZone";
import { RetailerForm } from "./components/RetailerForm";

export default function RetailerDetail() {
  const { retailerId } = useParams();
  const [retailer, setRetailer] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigation = useNavigate();

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const r = await Service.instance.data.retailer.getById(retailerId!);
        setRetailer(r);
        const s = await Service.instance.data.service.getByRetailer(retailerId!);
        setServices(s);
      } catch (err: any) {
        setError(err.message || "Failed to load retailer");
      } finally {
        setLoading(false);
      }
    }
    if (retailerId) fetchData();
  }, [retailerId]);

  const onDelete = async () => {
    if (!retailerId) return;
    try {
      await Service.instance.data.retailer.delete(retailerId);
      // Redirect to retailers list after deletion
      navigation("/retailers");
    } catch (err: any) {
      alert(err.message || "Failed to delete retailer");
    }
  }

  const onSave = async () => {
    if (!retailerId) return;
    try {
      // Currently, all fields are read-only, so no actual update is performed.
      // If fields become editable in the future, include them in the update payload.
      await Service.instance.data.retailer.update(retailerId, retailer);
      alert("Retailer updated successfully");
    } catch (err: any) {
      alert(err.message || "Failed to update retailer");
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  if (!retailer) {
    return <div className="text-red-500">Retailer not found</div>
  }

  return (
    <div className="flex flex-col pb-10 overflow-y-auto hide-scrollbar">
      <Link to="/retailers" className="text-sm">
        &lt; Back to list of retailers
      </Link>
      <h2 className="text-2xl font-bold mt-6">Edit retailer</h2>
      <GroupBox title="Retailer Information">
        <RetailerForm value={retailer} onChange={setRetailer} />
      </GroupBox>
      <div className="flex justify-end mt-4">
        <Button variant="outline" className="mr-2" onClick={() => navigation("/retailers")}>Cancel</Button>
        <Button variant="default" onClick={onSave}>Save</Button>
      </div>
      <GroupBox title="Services">
        {/* If ServiceTable does not accept services prop, remove it and handle data inside ServiceTable */}
        {services.length > 0 ? (
          <ServiceTable services={services} />
        ) : (
          <ServiceTable />
        )}
        <div className="flex justify-center mt-4">
          <Link
            to={`/retailers/${retailerId}/services/new`}
          >
            <Button>
              + Add new service
            </Button>
          </Link>
        </div>
      </GroupBox>
      <DangerZone onDelete={onDelete} className="mt-4" />
    </div>
  );
}