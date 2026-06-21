import { Graph } from "./types/graph.types";

export function hasPath(
  graph: Graph,
  start: string,
  destination: string,
  visited = new Set<string>(),
): boolean {
  if (start === destination) {
    return true;
  }

  if (visited.has(start)) {
    return false;
  }

  visited.add(start);

  for (const neighbor of graph[start] || []) {
    if (hasPath(graph, neighbor, destination, visited)) {
      return true;
    }
  }

  return false;
}
