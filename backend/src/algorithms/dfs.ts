import { Graph } from "./types/graph.types";

export function dfs(
  graph: Graph,
  node: string,
  visited = new Set<string>(),
): Set<string> {
  if (visited.has(node)) {
    return visited;
  }

  visited.add(node);

  for (const neighbor of graph[node] || []) {
    dfs(graph, neighbor, visited);
  }

  return visited;
}
