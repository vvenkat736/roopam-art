
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin, Edit } from 'lucide-react';
import { Doodle } from '../doodle';
import { useProfile } from '../profile-provider';
import { Skeleton } from '../ui/skeleton';
import { useEditMode } from '../edit-mode-provider';

const HeroSection = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { profile, loading } = useProfile();
  const editMode = useEditMode();

  if (loading) {
    return (
      <section id="home" className="relative w-full bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <div className="grid gap-6 lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr_550px] lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-4">
                <Skeleton className="h-16 w-3/4" />
                <Skeleton className="h-10 w-1/2" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (!profile) {
    return null;
  }

  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      {isAdmin && editMode && (
        <div className="absolute top-4 right-4 z-20">
          <Button onClick={() => editMode.setIsEditing(!editMode.isEditing)}>
            <Edit className="mr-2 h-4 w-4" />
            {editMode.isEditing ? 'Done Editing' : 'Edit Page'}
          </Button>
        </div>
      )}
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                {profile.name}
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                {profile.title}
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px] whitespace-pre-wrap">
                {profile.bio}
              </p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row items-center">
              <Link href="#gallery">
                <Button size="lg" className="w-full min-[400px]:w-auto">View Artwork</Button>
              </Link>
              <a href="/resume.pdf" download="Rangapriya-Aravamudhan-Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                </Button>
              </a>
            </div>
             <div className="flex items-center justify-start gap-2 pt-4">
                  <a href={profile?.contact.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                    <Button variant="ghost" size="icon"><Twitter className="h-6 w-6" /></Button>
                  </a>
                  <a href={profile?.contact.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                     <Button variant="ghost" size="icon"><Instagram className="h-6 w-6" /></Button>
                  </a>
                  <a href={profile?.contact.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                     <Button variant="ghost" size="icon"><Linkedin className="h-6 w-6" /></Button>
                  </a>
                  <a href={`mailto:${profile?.contact.email}`} aria-label="Email" className="text-muted-foreground hover:text-primary transition-colors">
                    <Button variant="ghost" size="icon"><Mail className="h-6 w-6" /></Button>
                  </a>
              </div>
          </div>
          <div className="relative hidden md:flex items-center justify-center">
             <Image
              src="https://picsum.photos/seed/hero/350/460"
              alt="Hero image"
              width={350}
              height={460}
              className="object-contain relative z-10 animate-sway rounded-lg"
              data-ai-hint="artistic photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
