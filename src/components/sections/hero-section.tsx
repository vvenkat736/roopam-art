'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Doodle } from '../doodle';
import { profile as initialProfile } from '@/lib/data';
import { useDoc } from '@/firebase';
import type { ProfileData } from '@/lib/types';
import { EditableField } from './editable-field';
import { doc, setDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

const HeroSection = ({ isAdmin }: { isAdmin: boolean }) => {
  const { data: profile, loading } = useDoc<ProfileData>('site/profile');
  const db = useFirestore();

  const handleSave = async (field: keyof ProfileData, value: string) => {
    if (!db || !profile) return;
    const profileRef = doc(db, 'site/profile');
    await setDoc(profileRef, { [field]: value }, { merge: true });
  };
  
  const currentProfile = profile || initialProfile;

  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                 <EditableField
                  initialValue={currentProfile.name}
                  onSave={(value) => handleSave('name', value)}
                  isAdmin={isAdmin}
                />
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                 <EditableField
                  initialValue={currentProfile.title}
                  onSave={(value) => handleSave('title', value)}
                  isAdmin={isAdmin}
                />
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]">
                 <EditableField
                  initialValue={currentProfile.bio}
                  onSave={(value) => handleSave('bio', value)}
                  isAdmin={isAdmin}
                  multiline
                />
              </p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row items-center">
              <Link href="#gallery">
                <Button size="lg" className="w-full min-[400px]:w-auto">View Artwork</Button>
              </Link>
              <a href="/resume.pdf" download="Rangapriya-Aravamudhan-Resume.pdf">
                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                </Button>
              </a>
            </div>
             <div className="flex items-center justify-start gap-2 pt-4">
                 <a
                    href={currentProfile.contact.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                    <Button variant="ghost" size="icon"><Twitter className="h-6 w-6" /></Button>
                </a>
                <a
                    href={currentProfile.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Instagram className="h-6 w-6" /></Button>
                </a>
                <a
                    href={currentProfile.contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Linkedin className="h-6 w-6" /></Button>
                </a>
                <a
                    href={`mailto:${currentProfile.contact.email}`}
                    aria-label="Email"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Mail className="h-6 w-6" /></Button>
                </a>
              </div>
          </div>
          <div className="relative hidden md:flex items-center justify-center">
            <Image
              src="https://images.unsplash.com/photo-1629908890207-aeb00412c013?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0d2VldHklMjBiaXJkfGVufDB8fHx8MTc1OTQxMTMwMHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Tweety Bird"
              width={350}
              height={460}
              className="object-contain relative z-10 animate-sway"
              data-ai-hint="cartoon bird"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
