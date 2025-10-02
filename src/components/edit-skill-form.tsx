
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
import type { Skill } from '@/lib/types';
import { Slider } from './ui/slider';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { addDoc, collection, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  level: z.number().min(0).max(100),
  category: z.string().min(1, 'Category is required.'),
  order: z.number(),
});

type EditSkillFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  skill: Skill | null;
  category?: string;
  existingSkills: Skill[];
  isNewCategory?: boolean;
};

export function EditSkillForm({
  open,
  onOpenChange,
  skill,
  category,
  existingSkills,
  isNewCategory = false,
}: EditSkillFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  
  useEffect(() => {
    if (open) {
      if (skill) {
        form.reset({
          name: skill.name,
          level: skill.level,
          category: skill.category,
          order: skill.order
        });
      } else {
        const skillsInCategory = existingSkills.filter(s => s.category === category);
        const maxOrder = skillsInCategory.length > 0 ? Math.max(...skillsInCategory.map(s => s.order)) : -1;
        form.reset({
          name: '',
          level: 50,
          category: category || '',
          order: maxOrder + 1,
        });
      }
    }
  }, [open, skill, category, form, existingSkills]);

  const onSaveSuccess = () => {
    toast({
        title: skill ? 'Skill Updated' : 'Skill Added',
        description: `The skill has been saved.`,
    });
    onOpenChange(false);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
        if (skill) {
            const docRef = doc(db, 'skills', skill.id);
            updateDoc(docRef, values)
                .then(onSaveSuccess)
                .catch(async (serverError) => {
                    const permissionError = new FirestorePermissionError({
                        path: `skills/${skill.id}`,
                        operation: 'update',
                        requestResourceData: values,
                    });
                    errorEmitter.emit('permission-error', permissionError);
                });
        } else {
            const skillsCollection = collection(db, 'skills');
            addDoc(skillsCollection, values)
                .then(onSaveSuccess)
                .catch(async (serverError) => {
                    const permissionError = new FirestorePermissionError({
                        path: 'skills',
                        operation: 'create',
                        requestResourceData: values,
                    });
                    errorEmitter.emit('permission-error', permissionError);
                });
        }
    } catch (error) {
        console.error("Error saving skill:", error);
    } finally {
        setIsSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!skill) return;
    setIsDeleting(true);

    try {
        const docRef = doc(db, 'skills', skill.id);
        deleteDoc(docRef)
            .then(() => {
                toast({
                    title: 'Skill Deleted',
                    description: `"${skill.name}" has been removed.`,
                });
                onOpenChange(false);
            })
            .catch(async (serverError) => {
                const permissionError = new FirestorePermissionError({
                    path: `skills/${skill.id}`,
                    operation: 'delete',
                });
                errorEmitter.emit('permission-error', permissionError);
            });
    } catch (error) {
        console.error("Error deleting skill:", error);
    } finally {
        setIsDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{skill ? 'Edit Skill' : 'Add New Skill'}</DialogTitle>
          <DialogDescription>
            {skill
              ? `Update the details for "${skill.name}".`
              : `Add a new skill.`}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skill Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Procreate" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               {(isNewCategory || skill) && (
                 <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g. Artistic" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              )}
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Proficiency Level ({field.value}%)</FormLabel>
                    <FormControl>
                        <Slider
                            value={[field.value]}
                            onValueChange={(values) => field.onChange(values[0])}
                            max={100}
                            step={1}
                        />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="flex-row justify-between items-center">
                 {skill && (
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
                          This action cannot be undone. This will permanently delete the skill "{skill.name}".
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
                <div className="flex gap-2 ml-auto">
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
