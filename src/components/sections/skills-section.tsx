
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Doodle } from '../doodle';
import { useCollection } from '@/firebase';
import type { Skill } from '@/lib/types';
import { useEditMode } from '../edit-mode-provider';
import { Button } from '../ui/button';
import { PlusCircle, Edit } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { EditSkillForm } from '../edit-skill-form';

const SkillsSection = () => {
  const { data: skills, loading } = useCollection<Skill>('skills');
  const editModeContext = useEditMode();
  const isEditing = editModeContext?.isEditing ?? false;

  const [formState, setFormState] = useState<{
    open: boolean;
    skill: Skill | null;
    category?: string;
    isNewCategory?: boolean;
  }>({ open: false, skill: null });

  const skillCategories = useMemo(() => {
    const predefinedCategories = ['Artistic', 'Soft Skills', 'Scientific'];
    const initialCategories: { [key: string]: Skill[] } = {};
    
    // Ensure predefined categories exist, even if they have no skills yet.
    const allCategories = new Set(predefinedCategories);
    if(skills) {
      skills.forEach(skill => allCategories.add(skill.category));
    }

    allCategories.forEach(cat => initialCategories[cat] = []);

    if (!skills) return initialCategories;

    const populatedCategories = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, initialCategories);

    // Sort skills within each category by the 'order' property
    for (const category in populatedCategories) {
        populatedCategories[category].sort((a,b) => a.order - b.order);
    }
    
    return populatedCategories;
  }, [skills]);

  const categories = Object.keys(skillCategories);

  const handleAddNew = (category?: string) => {
    setFormState({ open: true, skill: null, category, isNewCategory: !category });
  }

  const handleEdit = (skill: Skill) => {
    setFormState({ open: true, skill });
  }
  
  const defaultTab = categories.length > 0 ? categories[0] : '';

  return (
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
           {isEditing && (
              <Button onClick={() => handleAddNew()}>
                  <PlusCircle className="mr-2 h-4 w-4"/>
                  Add New Skill
              </Button>
           )}
        </div>

        {loading ? (
           <div className="w-full max-w-4xl mx-auto space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-48 w-full" />
           </div>
        ) : (
          <Tabs defaultValue={defaultTab} className="w-full max-w-4xl mx-auto">
            <TabsList className={`grid w-full grid-cols-${Math.max(categories.length, 1)}`}>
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
                      skillCategories[category].map((skill) => (
                        <div key={skill.id} className="space-y-2 group">
                          <div className="flex justify-between items-center">
                            <h3 className="font-medium text-foreground text-left">{skill.name}</h3>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-primary">{skill.level}%</span>
                              {isEditing && (
                                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => handleEdit(skill)}>
                                  <Edit className="h-4 w-4" />
                                  <span className="sr-only">Edit Skill</span>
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
                     {isEditing && (
                        <div className="flex justify-center pt-4 border-t border-border mt-6">
                            <Button variant="outline" size="sm" onClick={() => handleAddNew(category)}>
                                <PlusCircle className="mr-2 h-4 w-4"/>
                                Add Skill to {category}
                            </Button>
                        </div>
                     )}
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
      {formState.open && (
        <EditSkillForm
          open={formState.open}
          onOpenChange={(open) => setFormState({ open, skill: null })}
          skill={formState.skill}
          category={formState.category}
          existingSkills={skills || []}
          isNewCategory={formState.isNewCategory}
        />
      )}
    </section>
  );
};

export default SkillsSection;
