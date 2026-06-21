"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { serviceService } from "@/services/service.service";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  owner: z.string().optional(),
  criticality: z.number().min(1).max(5),
});

type FormValues = z.infer<typeof schema>;

export default function AddServiceDialog() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      owner: "",
      criticality: 1,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    try {
      await serviceService.createService(values);

      router.refresh();

      toast.success("Service created successfully");

      reset();
    } catch (error: unknown) {
      console.log(error);
      toast.error("Failed to create service");
    }
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button>Add Service</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Service</DialogTitle>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label>Name</Label>

            <Input {...register("name")} />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label>Owner</Label>

            <Input {...register("owner")} />
          </div>

          <div>
            <Label>Criticality</Label>

            <Input
              type="number"
              min={1}
              max={5}
              {...register("criticality", {
                valueAsNumber: true,
              })}
            />

            {errors.criticality && (
              <p className="text-red-500 text-sm mt-1">
                {errors.criticality.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            Create Service
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
