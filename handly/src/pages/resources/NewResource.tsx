
import { useParams, useNavigate, Link } from "react-router";
import { useState } from "react";
import Service from "@/services/Service";
import { GroupBox } from "@/components/GroupBox";
import { Button } from "@/components/ui/button";
import ResourceForm, { type IResourceInfo } from "./components/ResourceForm";

export default function NewResource() {

  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [newResource, setNewResource] = useState<IResourceInfo>({
    name: "",
    description: "",
    price: 1000000,
  })
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    setLoading(true);
    setError("");
    try {
      if (!serviceId) throw new Error("Missing serviceId");
      await Service.instance.data.resource.create({
        serviceId,
        ...newResource,
      });
      navigate(`/services/${serviceId}`);
    } catch (err: any) {
      setError(err.message || "Failed to create resource");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Link to={serviceId ? `/services/${serviceId}` : "/services"} className="text-sm">
        &lt; Back to service
      </Link>
      <h2 className="text-2xl font-bold mt-6">New resource</h2>
      <GroupBox title="Resource Information" contentClassName="gap-4 flex flex-col">
        <ResourceForm 
          value={newResource} 
          onChange={setNewResource} 
        />
      </GroupBox>
      {error && <div className="text-red-500 my-2 text-sm">{error}</div>}
      <div className="flex mt-4 justify-end">
        <Button
          className="mt-6"
          onClick={handleSave} disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </Button>
      </div>
    </>
  );
}