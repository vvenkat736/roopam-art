'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Doodle } from '../doodle';
import { type Skill } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';
import { useCollection } from '@/firebase/firestore/use-collection';
import { Button } from '../ui/button';
import { PlusCircle, Edit } from 'lucide-react';
import { EditSkillForm } from '../edit-skill-form';

const SkillsSection = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { data: skills, loading } = useCollection<Skill>('skills');
  const [editFormState, setEditFormState] = useState<{open: boolean, skill: Skill | null, category?: string, isNewCategory?: boolean}>({open: false, skill: null});

  const skillCategories = useMemo(() => {
    if (!skills) return {};
    return skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      acc[skill.category].sort((a,b) => (a.order ?? 0) - (b.order ?? 0))
      return acc;
    }, {} as {[key: string]: Skill[]});
  }, [skills]);

  const categories = Object.keys(skillCategories).filter(category => category !== 'Artistic');
  const defaultTab = categories.length > 0 ? categories[0] : '';
  
  const handleEdit = (skill: Skill) => {
    setEditFormState({ open: true, skill, category: skill.category });
  };
  
  const handleAdd = (category: string) => {
    setEditFormState({ open: true, skill: null, category });
  };
  
  const handleAddCategory = () => {
    setEditFormState({ open: true, skill: null, category: '', isNewCategory: true });
  }

  return (
    <>
    <section id="skills" className="w-full bg-background relative">
      <Doodle doodle="lines" className="top-10 right-10 w-48 h-48 opacity-30" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Skills & Expertise
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A blend of creative talent and technical knowledge, allowing for a
              unique multi-disciplinary approach.
            </p>
          </div>
        </div>

        {loading ? (
           <div className="w-full max-w-4xl mx-auto space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-48 w-full" />
           </div>
        ) : (
          <Tabs defaultValue={defaultTab} className="w-full max-w-4xl mx-auto">
            <TabsList className={`grid w-full grid-cols-${Math.max(categories.length, 1) || 1}`}>
              {categories.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <Card>
                  <CardContent className="p-6 space-y-6">
                    {skillCategories[category]?.length > 0 ? (
                      skillCategories[category].map((skill, index) => (
                        <div key={index} className="space-y-2 group">
                          <div className="flex justify-between items-center">
                            <h3 className="font-medium text-foreground text-left">{skill.name}</h3>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-primary">{skill.level}%</span>
                               {isAdmin && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => handleEdit(skill)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                          <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                        </div>
                      ))
                    ) : (
                       <div className="text-center py-8">
                         <p className="text-muted-foreground">No skills in this category yet.</p>
                       </div>
                    )}
                     {isAdmin && (
                        <div className="text-center mt-6">
                            <Button variant="outline" size="sm" onClick={() => handleAdd(category)}>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add Skill to {category}
                            </Button>
                        </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
             {isAdmin && (
                <div className="text-center mt-8">
                    <Button onClick={handleAddCategory}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Category
                    </Button>
                </div>
            )}
            {categories.length === 0 && !loading && (
              <div className="text-center py-12">
                 <p className="text-muted-foreground mb-4">No skill categories defined yet.</p>
              </div>
            )}
          </Tabs>
        )}
      </div>
    </section>
    {isAdmin && (
        <EditSkillForm
            open={editFormState.open}
            onOpenChange={(open) => setEditFormState({ ...editFormState, open })}
            skill={editFormState.skill}
            category={editFormState.category}
            isNewCategory={editFormState.isNewCategory}
            existingSkills={skills || []}
        />
    )}
    </>
  );
};

export default SkillsSection;
