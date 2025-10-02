
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';
import LoadingScreen from '@/components/loading-screen';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { User, LogIn } from 'lucide-react';
import { useFirebase } from '@/firebase';

export default function PageContent() {
  const router = useRouter();
  const { user, loading: userLoading } = useFirebase();

  if (userLoading) {
    return <LoadingScreen />;
  }

  // If a user is logged in, show the main content directly.
  if (user) {
    return (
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
    );
  }
  
  // If no user, show the welcome screen.
  // The 'View as Guest' button will re-render this component, but since 'user' will still be null,
  // it needs a way to show the content. A simple solution is a temporary client-side state.
  // A better long-term solution might involve URL query params or a more complex state management.
  // For now, this is a minimal-change fix. A quick local state will do.
  const [isGuest, setIsGuest] = React.useState(false);
  
  if (isGuest) {
     return (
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
    );
  }


  // If no user and not a guest, show the welcome screen.
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background p-4">
      <div className="text-center space-y-8">
          <Icons.logo className="h-24 w-24 mx-auto text-primary" />
          <h1 className="text-4xl font-bold tracking-tight">Welcome to Gambroos Den</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            You can log in as an administrator to manage content or continue as a guest to explore the portfolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => router.push('/login')}>
                  <User className="mr-2 h-5 w-5" />
                  Login as Admin
              </Button>
              <Button size="lg" variant="secondary" onClick={() => setIsGuest(true)}>
                  <LogIn className="mr-2 h-5 w-5" />
                  View as Guest
              </Button>
          </div>
      </div>
    </div>
  );
}
