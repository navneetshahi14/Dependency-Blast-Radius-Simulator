/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import StatusBadge from "./StatusBadge";
import EditServiceDialog from "./EditServiceDialog";
import DeleteServiceDialog from "./DeleteServiceDialog";

interface Props {
  services: any[];
}

export default function ServiceTable({ services }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>

          <TableHead>Owner</TableHead>

          <TableHead>Criticality</TableHead>

          <TableHead>Status</TableHead>

          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {services.map((service) => (
          <TableRow key={service.id}>
            <TableCell>{service.name}</TableCell>

            <TableCell>{service.owner}</TableCell>

            <TableCell>{service.criticality}</TableCell>

            <TableCell>
              <StatusBadge status={service.status} />
            </TableCell>

            <TableCell className="space-x-2">
              <EditServiceDialog service={service} />

              <DeleteServiceDialog service={service} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
