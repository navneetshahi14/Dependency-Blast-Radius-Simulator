import { Graph } from "./types/graph.types";

export function calculateMaxDepth(graph: Graph, node: string): number {
  let maxDepth = 0;

  for (const neighbour of graph[node] || []) {
    maxDepth = Math.max(maxDepth, 1 + calculateMaxDepth(graph, neighbour));
  }

  return maxDepth;
}

