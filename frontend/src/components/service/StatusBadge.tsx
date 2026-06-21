import { Badge } from "@/components/ui/badge";

interface Props {
  status: "HEALTHY" | "DEGRADED" | "FAILED";
}

export default function StatusBadge({ status }: Props) {
  if (status === "HEALTHY") {
    return <Badge className="bg-green-500">Healthy</Badge>;
  }

  if (status === "DEGRADED") {
    return <Badge className="bg-yellow-500">Degraded</Badge>;
  }

  return <Badge className="bg-red-500">Failed</Badge>;
}
