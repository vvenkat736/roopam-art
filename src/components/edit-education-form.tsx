
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2 } from 'lucide-react';
import { useFirestore } from '@/firebase';
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
} from 'firebase/firestore';
import type { Education } from '@/lib/types';
import { Textarea } from './ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';


const formSchema = z.object({
  institution: z.string().min(2, 'Institution name is required.'),
  degree: z.string().min(2, 'Degree is required.'),
  description: z.string().optional(),
  order: z.number(),
});

type EditEducationFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  education: Education | null;
  existingCount: number;
};

export function EditEducationForm({
  open,
  onOpenChange,
  education,
  existingCount,
}: EditEducationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  
  useEffect(() => {
    if (open) {
      if (education) {
        form.reset({
          institution: education.institution,
          degree: education.degree,
          description: education.description,
          order: education.order,
        });
      } else {
        form.reset({
          institution: '',
          degree: '',
          description: '',
          order: existingCount,
        });
      }
    }
  }, [open, education, existingCount, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!db) return;
    setIsSubmitting(true);

    try {
      if (education) {
        const eduRef = doc(db, 'education', education.id);
        await updateDoc(eduRef, values);
        toast({
          title: 'Education Entry Updated',
          description: `Changes to "${values.institution}" have been saved.`,
        });
      } else {
        await addDoc(collection(db, 'education'), values);
        toast({
          title: 'Education Entry Added',
          description: `"${values.institution}" has been added.`,
        });
      }
      onOpenChange(false);
    } catch (error) {
      console.error('Error saving education entry:', error);
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'There was a problem saving the entry. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!db || !education) return;
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, 'education', education.id));
      toast({
        title: 'Education Entry Deleted',
        description: `"${education.institution}" has been removed.`,
      });
      onOpenChange(false);
    } catch (error) {
       console.error("Error deleting education entry:", error);
       toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: "There was a problem deleting the entry.",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{education ? 'Edit Education' : 'Add Education'}</DialogTitle>
          <DialogDescription>
            {education ? 'Update the details for this entry.' : 'Add a new education entry to your portfolio.'}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="institution"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Institution</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Bishop Heber College" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="degree"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Degree / Certificate</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Master of Science in Biotechnology" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any additional details..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="flex-row justify-between items-center">
                 {education && (
                    <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="destructive" disabled={isDeleting}>
                        {isDeleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
                        Delete
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this education entry.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                 )}
                <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                        ) : (
                        'Save'
                        )}
                    </Button>
                </div>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
