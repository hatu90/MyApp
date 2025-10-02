import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Retailer } from "@/entities";

export default function RetailerCard({ retailer }: { retailer: Retailer }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {retailer.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          {retailer.description}
        </CardDescription>
      </CardContent>
    </Card>
  )
}