'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Icons } from '@/components/icons';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X, LogOut, Edit, Check } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { useUser } from '@/firebase/auth/use-user';
import { useEditMode } from './edit-mode-provider';


const navLinks = [
  { href: '#gallery', label: 'Gallery' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

const Header = ({ isAdmin }: { isAdmin: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { logout } = useUser();
  const editModeContext = useEditMode();


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };
  
  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  }
  
  const handleToggleEditMode = () => {
    if (editModeContext) {
      editModeContext.setIsEditing(!editModeContext.isEditing);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'border-b bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-lg text-foreground">Gambroos den</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAdmin && editModeContext && (
            <Button variant="outline" size="sm" onClick={handleToggleEditMode}>
              {editModeContext.isEditing ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Done Editing
                </>
              ) : (
                <>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Portfolio
                </>
              )}
            </Button>
          )}
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          )}
          <ThemeSwitcher />
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right">
                <div className="flex flex-col p-6">
                  <div className="mb-8 flex justify-between items-center">
                     <Link href="/" className="flex items-center gap-2" onClick={handleLinkClick}>
                        <Icons.logo className="h-8 w-8 text-primary" />
                        <span className="font-bold text-lg text-foreground">Gambroos den</span>
                      </Link>
                      <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                          <X className="h-6 w-6" />
                          <span className="sr-only">Close menu</span>
                        </Button>
                      </SheetClose>
                  </div>
                  <nav className="flex flex-col gap-4 mb-6">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                          onClick={handleLinkClick}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                     {isAdmin && editModeContext && (
                       <Button variant="outline" onClick={handleToggleEditMode} className="mt-4">
                          {editModeContext.isEditing ? (
                            <>
                              <Check className="mr-2 h-4 w-4" />
                              Done Editing
                            </>
                          ) : (
                            <>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Portfolio
                            </>
                          )}
                        </Button>
                    )}
                    {isAdmin && (
                       <Button variant="outline" onClick={handleLogout} className="mt-4">
                          <LogOut className="mr-2 h-4 w-4" />
                          Logout
                        </Button>
                    )}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
