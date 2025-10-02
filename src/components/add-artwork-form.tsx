'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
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
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { serverTimestamp, addDoc, collection } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type ArtworkStatus, type ArtworkCategory } from "@/lib/types";
import { app, db } from "@/firebase/config";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  price: z.coerce.number().min(0, "Price must be a positive number."),
  status: z.enum(['Available', 'Sold', 'Commissionable']),
  category: z.enum(['Biology', 'Botany', 'Microbiology', 'Educational']),
  image: z.instanceof(File).refine(file => file.size > 0, "An image is required."),
  imageHint: z.string().optional(),
});

type AddArtworkFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AddArtworkForm({ open, onOpenChange }: AddArtworkFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      status: "Available",
      category: "Biology",
      imageHint: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    let artworkData: any; // Define artworkData here to be accessible in catch
  
    try {
      // 1. Upload image to Firebase Storage
      const storage = getStorage(app);
      const imageRef = ref(storage, `artworks/${Date.now()}_${values.image.name}`);
      const snapshot = await uploadBytes(imageRef, values.image);
      const imageUrl = await getDownloadURL(snapshot.ref);
  
      // 2. Prepare artwork data for Firestore
      artworkData = {
        title: values.title,
        description: values.description,
        price: values.price,
        status: values.status,
        category: values.category,
        imageUrl: imageUrl,
        imageHint: values.imageHint || "",
        createdAt: serverTimestamp(),
      };
  
      // 3. Add artwork data to Firestore
      const artworksCollection = collection(db, 'artworks');
      await addDoc(artworksCollection, artworkData);
  
      toast({
        title: "Artwork Added",
        description: `"${values.title}" has been added to your gallery.`,
      });
      form.reset();
      onOpenChange(false);
  
    } catch (error: any) {
      console.error("Error adding new artwork:", error);
      
      // Check if it's a Firestore permission error and emit it
      if (error.code && error.code.startsWith('permission-denied')) {
        const permissionError = new FirestorePermissionError({
            path: 'artworks',
            operation: 'create',
            requestResourceData: artworkData,
        });
        errorEmitter.emit('permission-error', permissionError);
      } else {
        // Handle other errors (e.g., storage upload failed)
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: error.message || "There was a problem adding the artwork. Please try again.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Artwork</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new piece to your gallery.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Artwork Title" {...field} />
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
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the artwork" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (USD)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="1200" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(['Available', 'Sold', 'Commissionable'] as ArtworkStatus[]).map(status => (
                            <SelectItem key={status} value={status}>{status}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
               <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                         <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                         </FormControl>
                        <SelectContent>
                            {(['Biology', 'Botany', 'Microbiology', 'Educational'] as ArtworkCategory[]).map(cat => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              <FormField
                control={form.control}
                name="image"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Artwork Image</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/*" onChange={e => onChange(e.target.files?.[0])} {...rest} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="imageHint"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image Hint</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. abstract painting" {...field} value={field.value ?? ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Artwork"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
