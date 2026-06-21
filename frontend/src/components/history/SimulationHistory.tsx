/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Props {
  simulations: any[];
}

export default function SimulationHistoryTable({ simulations }: Props) {
  return (
    <div className="rounded-xl border p-6">
      <h2 className="text-2xl font-bold mb-6">Simulation History</h2>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Blast Radius</TableHead>

            <TableHead>Severity Score</TableHead>

            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {simulations.map((simulation) => (
            <TableRow key={simulation.id}>
              <TableCell>{simulation.blastRadius}</TableCell>

              <TableCell>{simulation.severityScore}</TableCell>

              <TableCell>
                {new Date(simulation.createdAt).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
