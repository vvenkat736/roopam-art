
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, PlusCircle } from 'lucide-react';
import { Doodle } from '../doodle';
import { useCollection } from '@/firebase';
import type { Education } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useEditMode } from '../edit-mode-provider';
import { Button } from '../ui/button';
import { EditEducationForm } from '../edit-education-form';

const EducationSection = () => {
  const { data: education, loading } = useCollection<Education>('education');
  const editModeContext = useEditMode();
  const isEditing = editModeContext?.isEditing ?? false;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEducation, setSelectedEducation] = useState<Education | null>(null);

  const sortedEducation = education?.sort((a, b) => a.order - b.order) || [];

  const handleEdit = (edu: Education) => {
    setSelectedEducation(edu);
    setIsFormOpen(true);
  }

  const handleAdd = () => {
    setSelectedEducation(null);
    setIsFormOpen(true);
  }

  return (
    <section id="education" className="w-full bg-secondary/30 relative">
      <Doodle doodle="leaf" className="bottom-0 left-10 w-32 h-32 opacity-80" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Education
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My academic journey has been a blend of art and science,
              shaping my unique creative perspective.
            </p>
          </div>
           {isEditing && (
              <Button onClick={handleAdd}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Education
              </Button>
            )}
        </div>

        <div className="relative max-w-3xl mx-auto">
          {loading ? (
             [...Array(3)].map((_, index) => (
                <div key={index} className="relative mb-8 md:mb-12">
                   <Skeleton className={`h-32 md:w-[calc(50%-2.5rem)] ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}/>
                </div>
             ))
          ) : (
            <>
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>
            {sortedEducation.map((edu, index) => (
              <div key={edu.id} className="relative mb-8 md:mb-12 group">
                <div className="hidden md:block absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
                      <GraduationCap className="w-5 h-5"/>
                  </div>
                </div>
                <Card className={`md:w-[calc(50%-2.5rem)] ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                  <CardHeader>
                    <CardTitle>{edu.institution}</CardTitle>
                    <CardDescription>{edu.degree}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                    {isEditing && (
                      <div className="flex justify-end mt-4">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(edu)}>
                          Edit
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
            </>
          )}
        </div>
      </div>
        <EditEducationForm
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          education={selectedEducation}
          existingCount={education?.length || 0}
        />
    </section>
  );
};

export default EducationSection;
