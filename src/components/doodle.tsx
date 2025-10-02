"use client";

import { cn } from "@/lib/utils";
import React from "react";

type DoodleName = "swirl" | "sparkle" | "leaf" | "lines";

interface DoodleProps extends React.SVGProps<SVGSVGElement> {
  doodle: DoodleName;
}

const doodles: Record<DoodleName, React.FC<React.SVGProps<SVGSVGElement>>> = {
  swirl: (props) => (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      style={{ ...props.style, animation: "spin 20s linear infinite" }}
    >
      <path
        d="M50,50 C20,80 80,80 50,50 C80,20 20,20 50,50 M50,50 C40,70 70,70 50,50 C70,30 40,30 50,50"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  ),
  sparkle: (props) => (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      style={{ ...props.style, animation: "sparkle-anim 3s ease-in-out infinite" }}
    >
      <path
        d="M50 10 L55 45 L90 50 L55 55 L50 90 L45 55 L10 50 L45 45 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  ),
  leaf: (props) => (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      style={{ ...props.style, animation: "sway 3s ease-in-out infinite" }}
    >
      <path
        d="M50 90 C 40 70, 40 50, 50 30 M50 90 C 60 70, 60 50, 50 30 M50 30 C 30 40, 70 40, 50 30"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  ),
  lines: (props) => (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      style={{ ...props.style, animation: "dash 5s linear infinite" }}
    >
      <path
        d="M10 20 L90 20 M10 40 L90 40 M10 60 L90 60 M10 80 L90 80"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="5, 10"
      />
    </svg>
  ),
};

export const Doodle: React.FC<DoodleProps> = ({ doodle, className, ...props }) => {
  const DoodleComponent = doodles[doodle];
  return (
    <div className={cn("pointer-events-none absolute", className)}>
      <DoodleComponent
        className="text-primary/40 dark:text-primary/30"
        {...props}
      />
    </div>
  );
};