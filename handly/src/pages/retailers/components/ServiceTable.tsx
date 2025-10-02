import { Table, TableRow, TableBody, TableCell, TableHead, TableHeader } from '@/components/ui/table';
import { Link } from 'react-router';


interface ServiceTableProps {
  services?: Array<{
    id: string;
    name: string;
    description?: string;
    price?: number;
  }>;
  viewOnly?: boolean;
}

export default function ServiceTable({ services, viewOnly }: ServiceTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Service Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {services && services.length > 0 ? (
          services.map((service) => (
            <TableRow key={service.id}>
              <TableCell>{service.name}</TableCell>
              <TableCell>{service.description || "-"}</TableCell>
              <TableCell>{service.price != null ? `$${service.price}` : "-"}</TableCell>
              <TableCell>
                <Link to={viewOnly ? `/services/${service.id}/bookings/new` : `/services/${service.id}`}>
                  View
                </Link>
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="text-center text-muted-foreground">No services found.</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}