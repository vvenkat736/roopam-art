"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { assessCommission } from "@/app/actions";
import { Loader2 } from "lucide-react";
import type { AssessCommissionRequestOutput } from "@/ai/flows/artwork-commission-status";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  commissionDetails: z
    .string()
    .min(20, "Please provide at least 20 characters of detail.")
    .max(2000, "Details cannot exceed 2000 characters."),
});

export function AiCommissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiResult, setAiResult] = useState<AssessCommissionRequestOutput | null>(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      commissionDetails: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setAiResult(null);

    try {
      const result = await assessCommission({ commissionDetails: values.commissionDetails });
      setAiResult(result);
      setIsAlertOpen(true);
    } catch (error) {
      console.error("Error assessing commission:", error);
      // You could show a toast notification here for the error
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="your.email@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="commissionDetails"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Commission Details</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your desired artwork. Include themes, colors, size, and any specific elements."
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Assessing...
              </>
            ) : (
              "Submit Request & Assess with AI"
            )}
          </Button>
        </form>
      </Form>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Commission Assessment Result</AlertDialogTitle>
            <AlertDialogDescription>
              Our AI tool has assessed your request based on the artist's
              current availability and style alignment.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {aiResult && (
            <div className="p-4 bg-secondary rounded-lg">
                <p className="font-semibold">
                  Decision:
                  <span className={aiResult.acceptCommission ? 'text-green-600' : 'text-red-600'}>
                    {aiResult.acceptCommission ? ' Likely to Accept' : ' Likely to Decline'}
                  </span>
                </p>
                <p><span className="font-semibold">Reason:</span> {aiResult.reason}</p>
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsAlertOpen(false)}>
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
