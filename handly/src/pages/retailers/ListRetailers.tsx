import { Link } from "react-router";
import RetailerCard from "./components/ReatailerCard";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthProvider";
import { useEffect, useState } from "react";
import type { Retailer } from "@/entities";
import Service from "@/services/Service";
import EmptyRetailer from "./EmptyRetailer";
import Loading from "@/components/Loading";


export default function ListRetailers() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [retailers, setRetailers] = useState<Retailer[]>([]);

  useEffect(() => {
    const fetchRetailers = async () => {
      if (user) {
        setLoading(true);
        const userRetailers = await Service.instance.data.retailer.getByAccountId(user.id);
        setRetailers(userRetailers);
        setLoading(false);
        setLoaded(true);
      }
    };

    fetchRetailers();
  }, [user]);


  if (loading && !loaded) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loading />
      </div>
    );
  }

  if (loaded && retailers.length === 0) {
    return <EmptyRetailer />
  }


  return (
    <div className="flex flex-col gap-4 p-4 min-h-0 overflow-y-auto">
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Retailers</h2>
        <p>Manage your retailers and their services from this page.</p>
      </div>
      {
        retailers.map((item) => (
          <Link to={`/retailers/${item.id}`} key={item.id}>
            <RetailerCard retailer={item} />
          </Link>
        ))
      }
      <Link to="/retailers/new" className="text-sm mr-auto button-link">
        <Button className="self-start">
          + Add Retailer
        </Button>
      </Link>
    </div>
  )
}