import { Graph } from "./types/graph.types";

interface Edge {
  sourceId: string;
  targetId: string;
}

export function buildForwardGraph(edges: Edge[]): Graph {
  const graph: Graph = {};

  for (const edge of edges) {
    if (!graph[edge.sourceId]) {
      graph[edge.sourceId] = [];
    }

    graph[edge.sourceId].push(edge.targetId);
  }

  return graph;
}

export function buildReverseGraph(edges: Edge[]): Graph {
  const graph: Graph = {};

  for (const edge of edges) {
    if (!graph[edge.targetId]) {
      graph[edge.targetId] = [];
    }

    graph[edge.targetId].push(edge.sourceId);
  }

  return graph;
}

export function buildgraph(edges: Edge[]): Graph {
  const graph: Graph = {};

  for (const edge of edges) {
    if (!graph[edge.targetId]) {
      graph[edge.targetId] = [];
    }

    graph[edge.targetId].push(edge.sourceId);
  }

  return graph;
}
