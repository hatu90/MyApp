
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import Service from "@/services/Service";
import { Link } from "react-router";
import { GroupBox } from "@/components/GroupBox";
import { Button } from "@/components/ui/button";
import Loading from "@/components/Loading";
import { DangerZone } from "@/components/DangerZone";
import type { IResourceInfo } from "./components/ResourceForm";
import ResourceForm from "./components/ResourceForm";

export default function ResourceDetail() {
  const { resourceId } = useParams();
  const [loading, setLoading] = useState(true);
  const [resourceInfo, setResourceInfo] = useState<IResourceInfo | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const navigation = useNavigate();
  

  useEffect(() => {
    async function fetchResource() {
      setLoading(true);
      setError("");
      try {
        const r = await Service.instance.data.resource.getById(resourceId!);
        setResourceInfo(r)
        setServiceId(r?.serviceId || null);
      } catch (err: any) {
        setError(err.message || "Failed to load resource");
      } finally {
        setLoading(false);
      }
    }
    if (resourceId) fetchResource();
  }, [resourceId]);

  const { name, price, description } = resourceInfo || {};

  const onSave = async () => {
    if (!resourceId) return;
    try {
      await Service.instance.data.resource.update(resourceId, {
        name,
        price,
        description,
      });
      alert("Resource updated successfully");
    } catch (err: any) {
      alert(err.message || "Failed to update resource");
    }
  }

  const onDelete = async () => {
    if (!resourceId) return;
    try {
      await Service.instance.data.resource.delete(resourceId);
      // Redirect to resources list after deletion
      navigation("/resources");
    } catch (err: any) {
      alert(err.message || "Failed to delete resource");
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <div className="text-red-500">{error}</div>
  }

  if (!resourceInfo) {
    return <div className="text-red-500">Resource not found</div>
  }

  return (
    <div className="flex flex-col pb-10 overflow-y-auto hide-scrollbar">
      <Link to={serviceId ? `/services/${serviceId}` : "/services"} className="text-sm">
        &lt; Back to service
      </Link>
      <h2 className="text-2xl font-bold mt-6">Edit resource</h2>
      <GroupBox title="Resource Information" contentClassName="gap-4 flex flex-col">
        <ResourceForm
          value={resourceInfo}
          onChange={setResourceInfo}
        />
      </GroupBox>
      <div className="flex mt-4 justify-end">
        <Button className="mt-6" onClick={onSave}>Save</Button>
      </div>
      <DangerZone onDelete={onDelete} className="mt-4" />
    </div>
  );
}