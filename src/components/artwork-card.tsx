
'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type Artwork } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Trash2, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { getStorage, ref, deleteObject } from 'firebase/storage';
import { doc, deleteDoc } from 'firebase/firestore';
import { buttonVariants } from './ui/button';
import { app, db } from '@/firebase/config';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


interface ArtworkCardProps {
  artwork: Artwork;
  isEditing?: boolean;
}

const ArtworkCard = ({ artwork, isEditing }: ArtworkCardProps) => {
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStatusVariant = (status: Artwork['status']) => {
    switch (status) {
      case 'Sold':
        return 'destructive';
      case 'Commissionable':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const handleDelete = async () => {
    if (!artwork.id) return;
    setIsDeleting(true);
    try {
      // Delete from Storage first
      if (artwork.imageUrl) {
        try {
            const storage = getStorage(app);
            // Create a reference from the full URL
            const imageRef = ref(storage, artwork.imageUrl);
            await deleteObject(imageRef);
        } catch (storageError: any) {
            // Log storage error but don't block firestore deletion
            // It's possible the image was already deleted or the URL is wrong
            console.warn("Could not delete image from storage:", storageError.message);
        }
      }
      
      // Delete from Firestore
      const docRef = doc(db, 'artworks', artwork.id);
      deleteDoc(docRef)
        .then(() => {
           toast({
              title: "Artwork Deleted",
              description: `"${artwork.title}" has been removed from your gallery.`,
            });
        })
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
                path: `artworks/${artwork.id}`,
                operation: 'delete',
            });
            errorEmitter.emit('permission-error', permissionError);
        });

    } catch (error) {
      console.error("Error deleting artwork: ", error);
      toast({
        variant: "destructive",
        title: "Deletion Failed",
        description: error instanceof Error ? error.message : "There was a problem deleting the artwork. Please try again.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative group/card">
       {isEditing && (
        <div className="absolute top-2 right-2 z-10 opacity-0 group-hover/card:opacity-100 transition-opacity">
           <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon" disabled={isDeleting}>
                 {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the artwork
                  "{artwork.title}" and remove its image from storage.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className={cn(buttonVariants({variant: "destructive"}))}>
                  Yes, delete it
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      )}
      <CardHeader className="p-0">
        <div className="relative group aspect-[3/4] overflow-hidden">
          {artwork.imageUrl && (
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={artwork.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
          <div className="absolute bottom-0 left-0 p-4 w-full">
             <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                <CardDescription className="text-sm text-background/90 line-clamp-3">
                    {artwork.description}
                </CardDescription>
             </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 bg-card">
        <div className="flex justify-between items-start">
            <div className="grid gap-1.5">
                <CardTitle className="text-lg">{artwork.title}</CardTitle>
                <p className="font-semibold text-primary">{formatPrice(artwork.price)}</p>
            </div>
            <Badge variant={getStatusVariant(artwork.status)} className={cn(
                artwork.status === 'Available' && 'bg-accent text-accent-foreground border-transparent',
                'capitalize'
            )}>
                {artwork.status}
            </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default ArtworkCard;
