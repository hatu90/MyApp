import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

export default function EmptyRetailer() {
  const navigate = useNavigate();
  return (
    <Card className="w-full max-w-md mx-auto mt-16 flex flex-col items-center justify-center p-8 border-0 md:border text-center">
      <h2 className="text-xl font-semibold mb-2">No Retailers Found</h2>
      <p className="text-muted-foreground mb-6">
        You haven't added any retailers yet. Click the button below to add your first retailer and get started!
      </p>
      <Button onClick={() => navigate("/retailers/new")}>Add Retailer</Button>
    </Card>
  );
}
