"use client";

import { Service } from "@/types/service.types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { serviceService } from "@/services/service.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const schema = z.object({
  name: z.string().min(1),
  owner: z.string().optional(),
  criticality: z.coerce.number().min(1).max(5),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  service: Service;
}

export default function EditServiceDialog({
  service,
}: Props) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: {
      name: service.name,
      owner: service.owner,
      criticality: service.criticality,
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      await serviceService.updateService(
        service.id,
        values
      );

      toast.success(
        "Service updated successfully"
      );

      router.refresh();
    } catch (error) {
        console.log(error)
      toast.error(
        "Failed to update service"
      );
    }
  }

  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="outline">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Edit Service
          </DialogTitle>
        </DialogHeader>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <Label>Name</Label>

            <Input
              {...register("name")}
            />

            {errors.name && (
              <p className="text-sm text-red-500 mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label>Owner</Label>

            <Input
              {...register("owner")}
            />
          </div>

          <div>
            <Label>Criticality</Label>

            <Input
              type="number"
              min={1}
              max={5}
              {...register(
                "criticality"
              )}
            />
          </div>

          <Button
            className="w-full"
            disabled={isSubmitting}
          >
            Update Service
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}