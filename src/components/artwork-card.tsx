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
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

interface ArtworkCardProps {
  artwork: Artwork;
}

const ArtworkCard = ({ artwork }: ArtworkCardProps) => {
  const placeholder = PlaceHolderImages.find((p) => p.id === artwork.imageId);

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

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative group aspect-[3/4] overflow-hidden">
          {placeholder && (
            <Image
              src={placeholder.imageUrl}
              alt={artwork.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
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
