
'use client';

import { useState, useEffect } from 'react';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LoadingScreen from '@/components/loading-screen';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function PageContent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time.
    const timer = setTimeout(() => setLoading(false), 1500); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }
  
  return (
    <FirebaseClientProvider>
      <div className="flex flex-col min-h-[100dvh] bg-background animate-fade-in">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <ArtworkGallerySection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </FirebaseClientProvider>
  );
}
