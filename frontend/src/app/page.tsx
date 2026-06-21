import DependencyGraph from "@/components/graph/DependencyGraph";
import DependencyPathPanel from "../components/graph/DependencyPathPanel";

async function getGraph() {
  const response = await fetch("http://localhost:5000/api/graph", {
    cache: "no-store",
  });

  const result = await response.json();

  return result.data;
}

export default async function GraphPage() {
  const graph = await getGraph();
  console.log(graph)

  return (
    <div className="grid grid-cols-4 gap-8">
      <div className="col-span-3">
        <DependencyGraph nodes={graph.nodes} edges={graph.edges}/>
      </div>

      <DependencyPathPanel />
    </div>
  );
}
