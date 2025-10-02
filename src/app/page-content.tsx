
'use client';

import React from 'react';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useUser } from '@/firebase/auth/use-user';
import LoadingScreen from '@/components/loading-screen';
import { Button } from '@/components/ui/button';
import { User, LogIn } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Doodle } from '@/components/doodle';
import { EditModeProvider } from '@/components/edit-mode-provider';
import { ProfileProvider } from '@/components/profile-provider';

function WelcomeScreen({ onGuest, onAdmin }) {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background relative overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-20" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32 opacity-20" />
       <div className="flex flex-col items-center gap-8 z-10">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Welcome to Gambroo's Den</h1>
        <div className="flex gap-4">
          <Button size="lg" onClick={onAdmin}>
            <LogIn className="mr-2 h-5 w-5" />
            Login as Admin
          </Button>
          <Button size="lg" variant="secondary" onClick={onGuest}>
            <User className="mr-2 h-5 w-5" />
            View as Guest
          </Button>
        </div>
      </div>
    </div>
  );
}


function MainContent({ isAdmin }: { isAdmin: boolean }) {
  const content = (
    <div className="flex flex-col min-h-[100dvh] bg-background animate-fade-in">
      <Header isAdmin={isAdmin} />
      <main className="flex-1">
        <HeroSection isAdmin={isAdmin} />
        <ArtworkGallerySection isAdmin={isAdmin} />
        <SkillsSection isAdmin={isAdmin} />
        <EducationSection isAdmin={isAdmin} />
        <ContactSection />
      </main>
      <Footer isAdmin={isAdmin} />
    </div>
  );

  const mainContent = <ProfileProvider>{content}</ProfileProvider>

  if (isAdmin) {
    return <EditModeProvider>{mainContent}</EditModeProvider>;
  }

  return mainContent;
}

export default function PageContent() {
  const { user, loading: userLoading } = useUser();
  const [isGuest, setIsGuest] = React.useState(false);
  const router = useRouter();

  if (userLoading) {
    return <LoadingScreen />;
  }

  // If user is logged in, show admin view
  if (user) {
    return <MainContent isAdmin={true} />;
  }
  
  // If user has chosen guest mode
  if (isGuest) {
     return <MainContent isAdmin={false} />;
  }

  // Otherwise, show the welcome screen
  return (
    <WelcomeScreen
      onAdmin={() => router.push('/login')}
      onGuest={() => setIsGuest(true)}
    />
  );
}
