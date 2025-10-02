
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin, Edit } from 'lucide-react';
import { Doodle } from '../doodle';
import { profile as initialProfile } from '@/lib/data';
import { useDoc } from '@/firebase';
import { useAdmin } from '@/firebase/auth/use-admin';
import type { ProfileData } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { EditableField } from './editable-field';
import { setDoc, doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';

const HeroSection = () => {
  const { data: profileData, loading } = useDoc<ProfileData>('site/profile');
  const profile = profileData || initialProfile;
  const { isAdmin } = useAdmin();
  const db = useFirestore();

  const handleSave = async (field: keyof ProfileData, value: string) => {
    if (!db || !isAdmin) return;
    const docRef = doc(db, 'site/profile');
    try {
      await setDoc(docRef, { [field]: value }, { merge: true });
    } catch(e) {
      errorEmitter.emit('permission-error', {
        path: docRef.path,
        operation: 'update',
        requestResourceData: { [field]: value },
      });
    }
  };

  const renderEditable = (field: keyof ProfileData, multiline = false) => {
    if (loading) return <span>Loading...</span>;
    
    return (
      <EditableField
        initialValue={profile[field] as string}
        onSave={(value) => handleSave(field, value)}
        isAdmin={isAdmin}
        multiline={multiline}
      />
    );
  };


  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                {renderEditable('name')}
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                {renderEditable('title')}
              </h2>
              <p className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]">
                {renderEditable('bio', true)}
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
                    href={profile.contact.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                    <Button variant="ghost" size="icon"><Twitter className="h-6 w-6" /></Button>
                </a>
                <a
                    href={profile.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Instagram className="h-6 w-6" /></Button>
                </a>
                <a
                    href={profile.contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Linkedin className="h-6 w-6" /></Button>
                </a>
                <a
                    href={`mailto:${profile.contact.email}`}
                    aria-label="Email"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Mail className="h-6 w-6" /></Button>
                </a>
              </div>
          </div>
          <div className="relative hidden md:flex items-center justify-center">
            <Image
              src="https://storage.googleapis.com/aai-web-samples/tweety.png"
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
