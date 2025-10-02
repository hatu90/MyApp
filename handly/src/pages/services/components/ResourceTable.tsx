import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Resource } from "@/entities";
import { Link } from "react-router";

export default function ResourceTable({ resources }: { resources: Array<Resource> }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {
          resources.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.description}</TableCell>
              <TableCell>$ {item.price}</TableCell>
              <TableCell>
                <Link to={`/resources/${item.id}`} className="text-primary hover:underline">
                  View
                </Link>
              </TableCell>
            </TableRow>
          ))
        }
      </TableBody>
    </Table>
  )
}