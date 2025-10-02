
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
import { setDoc, doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { EditableField } from './editable-field';

const HeroSection = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { profile, loading } = useProfile();
  const editMode = useEditMode();
  const db = useFirestore();

  const handleSave = (field: string) => async (value: string) => {
    if (!profile || !db) return;
    const profileRef = doc(db, 'site', 'profile');
    const updatedData = { ...profile, [field]: value };
    
    setDoc(profileRef, updatedData, { merge: true })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: profileRef.path,
          operation: 'update',
          requestResourceData: { [field]: value },
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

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
                <EditableField isAdmin={!!isAdmin} initialValue={profile?.name} onSave={handleSave('name')} />
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                <EditableField isAdmin={!!isAdmin} initialValue={profile?.title} onSave={handleSave('title')} />
              </h2>
              <div className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]">
                <EditableField isAdmin={!!isAdmin} initialValue={profile?.bio} onSave={handleSave('bio')} multiline />
              </div>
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
