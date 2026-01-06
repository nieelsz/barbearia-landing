"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookingModal } from '@/components/booking-modal';

const services = [
  { name: 'Corte Social', price: 'R$ 50' },
  { name: 'Barba Terapia', price: 'R$ 40' },
  { name: 'Combo Premium (Corte + Barba)', price: 'R$ 80' },
];

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[80vh] min-h-[500px] max-h-[720px] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex flex-col items-center px-4">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-shadow-lg">
          Não é só um corte. É uma afirmação.
        </h1>
        <p className="mt-4 max-w-[700px] text-lg text-foreground/80 md:text-xl">
          Na Barba & Navalha, cada cliente é único. Oferecemos um serviço de excelência para o homem moderno que valoriza qualidade e estilo.
        </p>
        <Button 
          size="lg" 
          className="mt-8 font-bold transition-transform duration-300 hover:scale-105"
          onClick={() => setIsModalOpen(true)}
        >
          Agendar Agora
        </Button>
      </div>
      <BookingModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} services={services} />
    </section>
  );
}
