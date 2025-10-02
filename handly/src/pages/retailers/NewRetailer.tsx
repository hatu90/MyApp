

import React, { useState } from "react";
import { useNavigate } from "react-router";
import Service from "@/services/Service";
import { Button } from "@/components/ui/button";
import { type IRetailerInfor, RetailerForm } from "./components/RetailerForm";
import { useAuth } from "@/contexts/AuthProvider";

export default function NewRetailer() {
  const [retailer, setRetailer] = useState<IRetailerInfor>({
    name: "",
    address: "",
    phone: "",
    email: "",
    description: ""
  })

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!retailer.name || !retailer.address || !retailer.email) {
      setError("Name, address, and email are required.");
      return;
    }
    setLoading(true);
    try {
      await Service.instance.data.retailer.create({ ...retailer, accountId: user!.id });
      navigate("/retailers");
    } catch (err: any) {
      setError(err.message || "Failed to create retailer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <a href="/retailers" className="text-sm">
        &lt; Back to list of retailers
      </a>
      <h2 className="text-2xl font-bold mt-6">New retailer</h2>
      <form onSubmit={handleSave} className="mt-4">
        <RetailerForm value={retailer} onChange={setRetailer} />
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        <div className="flex justify-end mt-4">
          <Button type="button" variant="outline" className="mr-2" onClick={() => navigate("/retailers")}>Cancel</Button>
          <Button type="submit" variant="default" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </>
  );
}