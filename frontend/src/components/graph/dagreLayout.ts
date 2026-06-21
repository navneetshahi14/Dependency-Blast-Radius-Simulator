/* eslint-disable @typescript-eslint/no-explicit-any */
import dagre from "@dagrejs/dagre";

export function getLayoutedElements(nodes: any, edges: any) {
  const dagreGraph = new dagre.graphlib.Graph();

  dagreGraph.setDefaultEdgeLabel(() => ({}));

  dagreGraph.setGraph({
    rankdir: "TB",
    ranksep: 150,
    nodesep: 80,
  });

  nodes.forEach((node: any) => {
    dagreGraph.setNode(node.id, {
      width: 250,
      height: 100,
    });
  });

  edges.forEach((edge: any) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node: any) => {
    const position = dagreGraph.node(node.id);

    node.position = {
      x: position.x - 125,
      y: position.y - 50,
    };
  });

  return {
    nodes,
    edges,
  };
}
