import OverviewCards from "@/components/dashboard/OverviewCards";

import RecentSimulationTable from "@/components/dashboard/RecentSimulations";

async function getOverview() {
  const response = await fetch("http://localhost:5000/api/dashboard/overview", {
    cache: "no-store",
  });

  const result = await response.json();

  return result.data;
}

async function getSimulations() {
  const response = await fetch("http://localhost:5000/api/simulation", {
    cache: "no-store",
  });

  const result = await response.json();

  return result.data;
}

export default async function DashboardPage() {
  const [overview, simulations] = await Promise.all([
    getOverview(),
    getSimulations(),
  ]);

  return (
    <div className="space-y-8 p-8">
      <div>
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <p className="text-muted-foreground">
          Dependency Blast Radius Simulator
        </p>
      </div>

      <OverviewCards overview={overview} />

      <RecentSimulationTable simulations={simulations} />
    </div>
  );
}
