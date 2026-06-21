"use client";

import { Service } from "@/types/service.types";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import { serviceService } from "@/services/service.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Props {
  service: Service;
}

export default function DeleteServiceDialog({ service }: Props) {
  const router = useRouter();

  async function handleDelete() {
    try {
      await serviceService.deleteService(service.id);

      toast.success("Service deleted successfully");

      router.refresh();
    } catch (error) {
      toast.error("Failed to delete service");
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button variant="destructive">Delete</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Service</AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to delete
            <span className="font-semibold"> {service.name}</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
