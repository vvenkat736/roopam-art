
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Check, X } from "lucide-react";
import { useEditMode } from "../edit-mode-provider";

interface EditableFieldProps {
  initialValue: string | null | undefined;
  onSave: (value: string) => void;
  isAdmin: boolean;
  multiline?: boolean;
}

export const EditableField: React.FC<EditableFieldProps> = ({
  initialValue,
  onSave,
  isAdmin,
  multiline = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  // Ensure the value is never null or undefined internally
  const [value, setValue] = useState(initialValue || "");
  const editModeContext = useEditMode();

  const isGloballyEditing = editModeContext?.isEditing ?? false;

  useEffect(() => {
    // Sync local editing state with global edit mode
    setIsEditing(isGloballyEditing);
    if (!isGloballyEditing) {
        setValue(initialValue || ""); // Reset on exiting global edit mode
    }
  }, [isGloballyEditing, initialValue]);


  const handleSave = () => {
    onSave(value);
    if (!isGloballyEditing) {
        setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setValue(initialValue || "");
    if (!isGloballyEditing) {
        setIsEditing(false);
    }
  };
  
  if (!isAdmin) {
    return <span className={multiline ? "whitespace-pre-wrap" : ""}>{initialValue || ""}</span>;
  }

  if (isEditing) {
    return (
      <div className="flex items-center gap-2">
        {multiline ? (
          <Textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-grow"
            rows={3}
          />
        ) : (
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-grow"
          />
        )}
        <Button size="icon" variant="ghost" onClick={handleSave}>
          <Check className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="ghost" onClick={handleCancel}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <span className="group relative">
      <span className={multiline ? "whitespace-pre-wrap" : ""}>{initialValue || ""}</span>
      {!isGloballyEditing && (
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setIsEditing(true)}
          className="ml-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Edit className="h-4 w-4" />
        </Button>
      )}
    </span>
  );
};
