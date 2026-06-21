import SimulationHistoryTable
from "@/components/history/SimulationHistory";

async function getHistory() {

  const response =
    await fetch(
      "http://localhost:5000/api/simulation",
      {
        cache: "no-store",
      }
    );

  const result =
    await response.json();

  return result.data;
}

export default async function HistoryPage() {

  const simulations =
    await getHistory();

  return (

    <div className="p-8">

      <SimulationHistoryTable
        simulations={simulations}
      />

    </div>

  );
}