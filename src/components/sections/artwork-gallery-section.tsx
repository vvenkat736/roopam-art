'use client';

import React, { useState } from 'react';
import ArtworkCard from '@/components/artwork-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Doodle } from '../doodle';
import { type Artwork } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Create mock artworks from placeholder images
const mockArtworks: Artwork[] = PlaceHolderImages.map((img, index) => ({
  id: img.id,
  title: `Artwork ${index + 1}`,
  description: img.description,
  price: 1200 + index * 150,
  status: index % 3 === 0 ? 'Sold' : (index % 3 === 1 ? 'Available' : 'Commissionable'),
  category: ['Biology', 'Botany', 'Microbiology', 'Educational'][index % 4] as Artwork['category'],
  imageUrl: img.imageUrl,
  imageHint: img.imageHint,
  createdAt: new Date(),
}));


const ArtworkGallerySection = () => {
  const categories = ['All Works', 'Biology', 'Botany', 'Microbiology', 'Educational'];
  const [artworks, setArtworks] = useState(mockArtworks);
  const [loading, setLoading] = useState(false);

  const filteredArtworks = (category: string) => {
    if (!artworks) return [];
    if (category === 'All Works') {
      return artworks;
    }
    return artworks.filter(artwork => artwork.category === category);
  }

  return (
    <section id="gallery" className="w-full bg-secondary/30 relative overflow-hidden">
      <Doodle doodle="sparkle" className="top-10 right-10 w-48 h-48 opacity-20" />
      <Doodle doodle="swirl" className="bottom-10 left-10 w-48 h-48 opacity-20" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Artwork Gallery
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore a curated selection of my work, from vibrant paintings to
              intricate digital illustrations.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Tabs defaultValue="All Works" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
              ))}
            </TabsList>
            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                {loading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                    {[...Array(3)].map((_, i) => (
                       <div key={i} className="space-y-2">
                          <Skeleton className="h-[400px] w-full" />
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                       </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                    {filteredArtworks(category).map((artwork) => (
                      <ArtworkCard key={artwork.id} artwork={artwork} />
                    ))}
                    {filteredArtworks(category).length === 0 && (
                      <p className="col-span-full text-center text-muted-foreground">
                        No artworks in this category yet.
                      </p>
                    )}
                  </div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ArtworkGallerySection;
