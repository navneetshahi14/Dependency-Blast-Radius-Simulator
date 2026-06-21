/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import DeleteDependencyDialog from "./DeleteDependencyDialog";

interface Props {
  dependencies: any[];
}

export default function DependencyTable({ dependencies }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Source</TableHead>

          <TableHead>Target</TableHead>

          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {dependencies.map((dependency) => (
          <TableRow key={dependency.id}>
            <TableCell>{dependency.source.name}</TableCell>

            <TableCell>{dependency.target.name}</TableCell>

            <TableCell>
              <DeleteDependencyDialog id={dependency.id} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
