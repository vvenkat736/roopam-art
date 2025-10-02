
'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin, Upload, Loader2 } from 'lucide-react';
import { Doodle } from '../doodle';
import { type ProfileData } from '@/lib/types';
import { EditableField } from './editable-field';
import { getStorage, ref, getDownloadURL, uploadBytes } from 'firebase/storage';
import { useEditMode } from '../edit-mode-provider';
import { useToast } from '@/hooks/use-toast';
import { EditableLink } from './editable-link';
import { setDoc, doc } from 'firebase/firestore';
import { app, db } from '@/firebase/config';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useProfile } from '../profile-provider';
import { Skeleton } from '../ui/skeleton';


const HeroSection = ({ isAdmin }: { isAdmin: boolean }) => {
  const { profile, loading } = useProfile();
  const editModeContext = useEditMode();
  const isEditing = isAdmin && editModeContext?.isEditing;
  const { toast } = useToast();

  const [resumeUrl, setResumeUrl] = useState('/resume.pdf');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storage = getStorage(app);
    const resumeRef = ref(storage, 'resume/resume.pdf');
    getDownloadURL(resumeRef)
      .then((url) => setResumeUrl(url))
      .catch((error) => {
        // If it doesn't exist, we just keep the default.
        console.log("No resume found in storage, using default.");
      });
  }, []);

  const handleSave = (field: keyof Omit<ProfileData, 'contact'>, value: any) => {
    const profileRef = doc(db, 'site/profile');
    const data = { [field]: value };
    setDoc(profileRef, data, { merge: true })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: profileRef.path,
            operation: 'update',
            requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
    });
  };
  
  const handleSaveContact = (field: string, value: string) => {
    const profileRef = doc(db, 'site/profile');
    const keys = field.split('.');
    let updateData: any = { [keys.pop()!]: value };
    for (let i = keys.length - 1; i >= 0; i--) {
        updateData = { [keys[i]]: updateData };
    }
    
    setDoc(profileRef, { contact: updateData }, { merge: true })
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
                path: profileRef.path,
                operation: 'update',
                requestResourceData: { contact: updateData },
            });
            errorEmitter.emit('permission-error', permissionError);
        });
  };


  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const storage = getStorage(app);
      const resumeRef = ref(storage, 'resume/resume.pdf');
      await uploadBytes(resumeRef, file);
      const newUrl = await getDownloadURL(resumeRef);
      setResumeUrl(newUrl);
      toast({
        title: "Resume Uploaded",
        description: "Your new resume has been uploaded successfully.",
      });
    } catch (error) {
      console.error("Error uploading resume:", error);
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: "There was a problem uploading your resume.",
      });
    } finally {
      setIsUploading(false);
    }
  };
  
  const currentProfile = profile;

  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr,400px] xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                 {loading ? <Skeleton className="h-16 w-3/4" /> : <EditableField
                  initialValue={currentProfile.name}
                  onSave={(value) => handleSave('name', value)}
                  isAdmin={isAdmin}
                />}
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                 {loading ? <Skeleton className="h-10 w-1/2" /> : <EditableField
                  initialValue={currentProfile.title}
                  onSave={(value) => handleSave('title', value)}
                  isAdmin={isAdmin}
                />}
              </h2>
              <div className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]">
                 {loading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                 ) : <EditableField
                  initialValue={currentProfile.bio}
                  onSave={(value) => handleSave('bio', value)}
                  isAdmin={isAdmin}
                  multiline
                />}
              </div>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row items-center">
              <Link href="#gallery">
                <Button size="lg" className="w-full min-[400px]:w-auto">View Artwork</Button>
              </Link>
              <a href={resumeUrl} download="Rangapriya-Aravamudhan-Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                </Button>
              </a>
               {isEditing && (
                  <>
                    <Button size="lg" variant="secondary" className="w-full min-[400px]:w-auto" onClick={handleUploadClick} disabled={isUploading}>
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            <>
                                <Upload className="mr-2 h-4 w-4" />
                                Upload Resume
                            </>
                        )}
                    </Button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf"
                    />
                  </>
               )}
            </div>
             <div className="flex items-center justify-start gap-2 pt-4">
                  {loading ? <Skeleton className="h-10 w-48" /> : <>
                    <EditableLink
                      href={currentProfile.contact.social.twitter}
                      onSave={(value) => handleSaveContact('social.twitter', value)}
                      isAdmin={isAdmin}
                      aria-label="Twitter"
                    >
                      <Twitter className="h-6 w-6" />
                    </EditableLink>
                    <EditableLink
                      href={currentProfile.contact.social.instagram}
                      onSave={(value) => handleSaveContact('social.instagram', value)}
                      isAdmin={isAdmin}
                      aria-label="Instagram"
                    >
                      <Instagram className="h-6 w-6" />
                    </EditableLink>
                    <EditableLink
                      href={currentProfile.contact.social.linkedin}
                      onSave={(value) => handleSaveContact('social.linkedin', value)}
                      isAdmin={isAdmin}
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-6 w-6" />
                    </EditableLink>
                    <EditableLink
                      href={`mailto:${currentProfile.contact.email}`}
                      onSave={(value) => handleSaveContact('email', value)}
                      isAdmin={isAdmin}
                      aria-label="Email"
                      isMail
                    >
                      <Mail className="h-6 w-6" />
                    </EditableLink>
                  </>}
              </div>
          </div>
          <div className="relative hidden md:flex items-center justify-center">
             <Image
              src="https://storage.googleapis.com/aai-web-samples/tweety-transparent.png"
              alt="Tweety Bird"
              width={350}
              height={460}
              className="object-contain relative z-10 animate-sway"
              data-ai-hint="cartoon bird transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
