import StatCard from "./StatCard";

interface Props {
  overview: {
    healthyServices: number;
    degradedServices: number;
    failedServices: number;
    totalServices: number;
    totalDependencies: number;
    totalSimulations: number;
    averageSeverity: number;
  };
}

export default function OverviewCards({ overview }: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Healthy Services"
        value={overview.healthyServices}
        color="text-green-500"
      />

      <StatCard
        title="Failed Services"
        value={overview.failedServices}
        color="text-red-500"
      />

      <StatCard
        title="Degraded Services"
        value={overview.degradedServices}
        color="text-yellow-500"
      />

      <StatCard
        title="Total Services"
        value={overview.totalServices}
        color="text-blue-500"
      />

      <StatCard
        title="Dependencies"
        value={overview.totalDependencies}
        color="text-purple-500"
      />

      <StatCard
        title="Simulations"
        value={overview.totalSimulations}
        color="text-pink-500"
      />

      <StatCard
        title="Average Severity"
        value={overview.averageSeverity}
        color="text-orange-500"
      />
    </div>
  );
}
