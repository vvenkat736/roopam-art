
'use client';

import { Icons } from './icons';

const LoadingScreen = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-background animate-fade-out">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-24 w-24 rounded-full bg-primary/20 animate-ping"></div>
        <Icons.logo className="h-16 w-16 text-primary animate-pulse" />
      </div>
    </div>
  );
};

export default LoadingScreen;
