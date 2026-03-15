"use client";

import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import React, { use } from "react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import createJobApplication from "@/lib/actions/job-applications";

interface CreateJobApplicationDialogProps {
  boardId: string;
  columnId: string;
}
const addJobSchema = z.object({
  company: z.string().min(1, "Company is required"),
  position: z.string().min(1, "Position is required"),
  location: z.string().optional(),
  salary: z.string().optional(),
  jobUrl: z.string().url("Invalid URL").optional(),
  tags: z.string().optional(),
  description: z.string().optional(),
  notes: z.string().optional(),
});
export default function CreateJobApplicationDialog({
  boardId,
  columnId,
}: CreateJobApplicationDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [successMessage, setSuccessMesssage] = React.useState("");
  const [serverError, setServerError] = React.useState("");

  const {
    register,
    reset,
    handleSubmit,

    formState: { errors },
  } = useForm({
    resolver: zodResolver(addJobSchema),
  });
  const onSubmit = async (data: z.infer<typeof addJobSchema>) => {
    try {
      const result = await createJobApplication({
        ...data,
        boardId,
        columnId,
        tags: data.tags
          ? data.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter((tag) => tag.length > 0)
          : [],
      });

      if (result.error) {
        setServerError(result.error);
        return;
      } else {
        setSuccessMesssage("Job application added successfully!");
      }
    } catch (error) {
      setServerError("Failed to create job application. Please try again.");
      return;
    }
    console.log("Form data:", data);
    console.log("BoardID:", boardId);
    console.log("ColumnID:", columnId);
    reset();
    setOpen(false);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button
          variant={"outline"}
          className="w-full mb-4 justify-start text-muted-foreground border-dashed border-2 hover:border-indigo-300 hover:bg-indigo-50/50"
        >
          <Plus />
          Track Application
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>New Application</DialogTitle>
          <DialogDescription>
            Add a job application to your board.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-5">
            {serverError && (
              <div className="p-3 text-sm text-red-700 bg-red-100 rounded">
                {serverError}
              </div>
            )}
            {successMessage && (
              <div className="p-3 text-sm text-green-700 bg-green-100 rounded">
                {successMessage}
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="company">Company *</Label>
                <Input id="company" required {...register("company")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="position">Position *</Label>
                <Input id="position" required {...register("position")} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="location">Location </Label>
                <Input id="location" {...register("location")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="salary">Salary </Label>
                <Input
                  id="salary"
                  placeholder="e.g,. $100k -$150k"
                  {...register("salary")}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="jobUrl">Job URL </Label>
              <Input
                id="jobUrl"
                placeholder="e.g,. https://company.com/job"
                {...register("jobUrl")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="tags">Tags (comma-separated) </Label>
              <Input
                id="tags"
                placeholder="e.g,. JavaScript, React, Node.js"
                {...register("tags")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Full Description of the role..."
                {...register("description")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                rows={4}
                placeholder="Additional notes..."
                {...register("notes")}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="cursor-pointer hover:bg-primary/60"
            >
              Add Application
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
