/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Handle,
  Position,
} from "reactflow";

import { useSimulationStore }
from "@/store/simulation.store";

export default function ServiceNode({
  data,
}: any) {

  const result =
    useSimulationStore(
      state => state.result
    );

  let borderColor =
    "border-green-500";

  if (
    result?.impactedServices.some(
      s => s.id === data.id
    )
  ) {
    borderColor =
      "border-orange-500";
  }

  if (
    result?.failedServices.some(
      s => s.id === data.id
    )
  ) {
    borderColor =
      "border-red-500";
  }

  return (

    <div
      className={`
      min-w-55
      rounded-xl
      border-2
      bg-white
      shadow-lg
      p-4
      ${borderColor}
    `}
    >

      <Handle
        type="target"
        position={Position.Top}
      />

      <h3 className="font-bold">

        {data.label}

      </h3>

      <p className="text-sm">

        Owner:
        {" "}
        {data.owner}

      </p>

      <p className="text-sm">

        Criticality:
        {" "}
        {data.criticality}

      </p>

      <Handle
        type="source"
        position={Position.Bottom}
      />

    </div>
  );
}