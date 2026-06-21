/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import ReactFlow, { Background, Controls, MiniMap } from "reactflow";

import "reactflow/dist/style.css";

import ServiceNode from "./ServiceNode";
import { useSimulationStore } from "@/store/simulation.store";
import { graphService } from "@/services/graph.service";
import { useSimulationSocket } from "@/hooks/useSimulationSocket";
import { getLayoutedElements } from "./dagreLayout";

const nodeTypes = {
  serviceNode: ServiceNode,
};

export default function DependencyGraph({ nodes, edges }: any) {
  const result = useSimulationStore((state) => state.result);

  useSimulationSocket();

  const setDependencyPath = useSimulationStore(
    (state) => state.setDependencyPath,
  );

  async function handleNodeClick(_: any, node: any) {
    if (!result) return;

    const failedService = result.failedServices[0];

    const path = await graphService.getPath(node.id, failedService.id);

    setDependencyPath(path);
  }

  const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
    nodes,
    edges,
  );

  return (
    <div className="h-screen">
      <ReactFlow
        nodes={layoutedNodes}
        edges={layoutedEdges}
        fitView
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        fitViewOptions={{
          padding: 0.3,
        }}
      >
        <Background />

        <MiniMap />

        <Controls />
      </ReactFlow>
    </div>
  );
}
