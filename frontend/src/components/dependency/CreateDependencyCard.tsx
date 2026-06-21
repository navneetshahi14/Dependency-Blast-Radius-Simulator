/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { dependencyService } from "@/services/dependency.service";
import { Service } from "@/types/service.types";

interface Props {
  services: Service[];
}

export default function CreateDependencyCard({ services }: Props) {
  const router = useRouter();

  const [sourceId, setSourceId] = useState<string | null>(null);

  const [targetId, setTargetId] = useState<string | null>(null);

  async function handleCreate() {
    if (!sourceId || !targetId) {
      toast.error("Please select both source and target services");
      return;
    }

    try {
      await dependencyService.createDependency(sourceId, targetId);

      toast.success("Dependency created successfully");

      router.refresh();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message || "Failed to create dependency",
      );
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Dependency</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <p className="mb-2">Source Service</p>

          <Select value={sourceId} onValueChange={setSourceId}>
            <SelectTrigger>
              <SelectValue placeholder="Select source" />
            </SelectTrigger>

            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <p className="mb-2">Target Service</p>

          <Select value={targetId} onValueChange={setTargetId}>
            <SelectTrigger>
              <SelectValue placeholder="Select target" />
            </SelectTrigger>

            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button className="w-full" onClick={handleCreate}>
          Create Dependency
        </Button>
      </CardContent>
    </Card>
  );
}
