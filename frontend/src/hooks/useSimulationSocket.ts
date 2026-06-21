"use client";

import { socket } from "@/lib/socket";
import { useSimulationStore } from "@/store/simulation.store";
import { useEffect } from "react";
import { toast } from "sonner";

export function useSimulationSocket() {
  const setResult = useSimulationStore((state) => state.setResult);

  useEffect(() => {
    socket.on("simulation-completed", (data) => {
      setResult(data);

      toast.success("Simulation updated");
    });

    return () => {
      socket.off("simulation-completed");
    };
  }, [setResult]);
}
