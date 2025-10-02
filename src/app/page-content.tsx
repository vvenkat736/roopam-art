
'use client';

import { useState, useEffect } from 'react';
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

type PageState = 'loading' | 'welcome' | 'viewing';

export default function PageContent() {
  const [pageState, setPageState] = useState<PageState>('loading');
  const router = useRouter();
  const { user, loading: userLoading } = useFirebase();

  useEffect(() => {
    // If Firebase is still checking auth state, show loading
    if (userLoading) {
      setPageState('loading');
      return;
    }
    
    // If a user is logged in, go directly to viewing mode
    if (user) {
      setPageState('viewing');
    } else {
      // If no user, show the welcome screen after a brief delay
      const timer = setTimeout(() => {
        setPageState('welcome');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [user, userLoading]);

  const handleLogin = () => {
    router.push('/login');
  };

  const handleGuest = () => {
    setPageState('viewing');
  };

  if (pageState === 'loading') {
    return <LoadingScreen />;
  }
  
  if (pageState === 'welcome') {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-background p-4">
        <div className="text-center space-y-8">
            <Icons.logo className="h-24 w-24 mx-auto text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Welcome to Gambroos Den</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              You can log in as an administrator to manage content or continue as a guest to explore the portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={handleLogin}>
                    <User className="mr-2 h-5 w-5" />
                    Login as Admin
                </Button>
                <Button size="lg" variant="secondary" onClick={handleGuest}>
                    <LogIn className="mr-2 h-5 w-5" />
                    View as Guest
                </Button>
            </div>
        </div>
      </div>
    );
  }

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
