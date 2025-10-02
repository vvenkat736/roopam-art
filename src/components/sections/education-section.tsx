
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, PlusCircle, Edit } from 'lucide-react';
import { Doodle } from '../doodle';
import { type Education } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '../ui/button';
import { EditEducationForm } from '../edit-education-form';


const EducationSection = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { data: education, loading } = useCollection<Education>('education', 'order');
  const [editFormState, setEditFormState] = useState<{open: boolean, education: Education | null}>({open: false, education: null});

  const sortedEducation = useMemo(() => {
    return education ? [...education].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : [];
  }, [education]);

  const handleEdit = (edu: Education) => {
    setEditFormState({ open: true, education: edu });
  };
  
  const handleAdd = () => {
    setEditFormState({ open: true, education: null });
  };

  return (
    <>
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
                  {isAdmin && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleEdit(edu)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                  <CardHeader>
                    <CardTitle>{edu.institution}</CardTitle>
                    <CardDescription>{edu.degree}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
            </>
          )}
           {isAdmin && (
              <div className="text-center mt-8">
                  <Button onClick={handleAdd}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Education Entry
                  </Button>
              </div>
            )}
        </div>
      </div>
    </section>
     {isAdmin && (
        <EditEducationForm
          open={editFormState.open}
          onOpenChange={(open) => setEditFormState({ ...editFormState, open })}
          education={editFormState.education}
          existingCount={sortedEducation.length}
        />
      )}
    </>
  );
};

export default EducationSection;
