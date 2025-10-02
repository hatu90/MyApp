import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { GroupBox } from "@/components/GroupBox";
import ServiceTable from "./components/ServiceTable";
import Service from "@/services/Service";
import Loading from "@/components/Loading";

export default function RetailerView() {
  const { retailerId } = useParams();
  const [retailer, setRetailer] = useState<any>(null);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  if (!retailer) {
    return <div className="text-red-500">Retailer not found</div>;
  }

  return (
    <>
      <Link to="/retailers" className="text-sm">
        &lt; Back to list of retailers
      </Link>
      <h2 className="text-2xl font-bold mt-6">Retailer details</h2>
      <GroupBox title="Retailer Information">
        <div className="mb-2">
          <span className="font-semibold">Name: </span>
          <span>{retailer?.name || "-"}</span>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Address: </span>
          <span>{retailer?.address || "-"}</span>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Contact Number: </span>
          <span>{retailer?.phone || "-"}</span>
        </div>
        <div className="mb-2">
          <span className="font-semibold">Email: </span>
          <span>{retailer?.email || "-"}</span>
        </div>
      </GroupBox>
      <GroupBox title="Services">
        <ServiceTable services={services} viewOnly />
      </GroupBox>
    </>
  );
}
