import React from 'react';
import { artworks } from '@/lib/data';
import ArtworkCard from '@/components/artwork-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Doodle } from '../doodle';

const ArtworkGallerySection = () => {
  const categories = ['All Works', 'Biology', 'Botany', 'Microbiology', 'Educational'];
  
  const filteredArtworks = (category: string) => {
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
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ArtworkGallerySection;
