"use client";

import Link from 'next/link';
import { BarberPoleIcon } from '@/components/icons/barber-pole-icon';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';


export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const navItems = [
    { name: 'Serviços', href: '#services' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Dúvidas', href: '#faq' },
    { name: 'Localização', href: '#location' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="flex flex-1 items-center md:flex-none">
          {/* Mobile Navigation */}
          <div className="md:hidden mr-4">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[240px] sm:w-[300px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between p-4 border-b">
                     <Link href="/" className="flex items-center space-x-2" onClick={() => setIsSheetOpen(false)}>
                      <BarberPoleIcon className="h-6 w-6 text-primary" />
                      <span className="font-bold font-headline">
                        Barba & Navalha
                      </span>
                    </Link>
                  </div>
                  <nav className="flex flex-col gap-4 p-4">
                    {navItems.map((item) => (
                      <SheetClose key={item.name} asChild>
                        <Link
                          href={item.href}
                          className="text-lg font-medium text-foreground/80 transition-colors hover:text-primary"
                        >
                          {item.name}
                        </Link>
                      </SheetClose>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          
          <Link href="/" className="flex items-center space-x-2">
            <BarberPoleIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              Barba & Navalha
            </span>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center justify-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Placeholder for right side alignment on desktop */}
        <div className="hidden md:flex flex-1" />
      </div>
    </header>
  );
}
