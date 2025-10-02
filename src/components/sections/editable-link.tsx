
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, X, Link } from 'lucide-react';
import { useEditMode } from '../edit-mode-provider';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

interface EditableLinkProps {
  href: string;
  onSave: (value: string) => void;
  isAdmin: boolean;
  isMail?: boolean;
  'aria-label': string;
  children: React.ReactNode;
}

export const EditableLink: React.FC<EditableLinkProps> = ({
  href,
  onSave,
  isAdmin,
  isMail = false,
  children,
  ...props
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(isMail ? href.replace('mailto:', '') : href);
  const editModeContext = useEditMode();

  const isGloballyEditing = editModeContext?.isEditing ?? false;

  useEffect(() => {
    const newValue = isMail ? href.replace('mailto:', '') : href;
    setValue(newValue);
  }, [href, isMail]);
  
  const handleSave = () => {
    onSave(value);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setValue(isMail ? href.replace('mailto:', '') : href);
    setIsEditing(false);
  };
  
  if (!isAdmin) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={props['aria-label']}
            className="text-muted-foreground hover:text-primary transition-colors"
        >
          {children}
        </a>
    );
  }

  if (!isGloballyEditing) {
      return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={props['aria-label']}
            className="text-muted-foreground hover:text-primary transition-colors"
        >
            {children}
        </a>
      )
  }


  return (
    <Popover open={isEditing} onOpenChange={setIsEditing}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={props['aria-label']}>
            {children}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Edit Link</h4>
            <p className="text-sm text-muted-foreground">
              Update the URL for {props['aria-label']}.
            </p>
          </div>
          <div className="flex items-center gap-2">
             <Link className="h-4 w-4 text-muted-foreground" />
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-grow"
              placeholder={isMail ? 'your@email.com' : 'https://...'}
            />
            <Button size="icon" variant="ghost" onClick={handleSave}>
              <Check className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" onClick={handleCancel}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
