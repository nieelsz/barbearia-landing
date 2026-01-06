"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";


const testimonials = [
  {
    quote:
      'Atendimento impecável e profissionais de primeira. O corte ficou exatamente como eu queria. Virei cliente fiel!',
    author: 'Carlos Almeida',
    avatarId: 'testimonial-avatar-1',
  },
  {
    quote:
      'A barba terapia é sensacional. Um verdadeiro ritual de relaxamento e cuidado. Recomendo a todos!',
    author: 'João Pereira',
    avatarId: 'testimonial-avatar-2',
  },
  {
    quote:
      'Ambiente super estiloso e aconchegante. Me senti em casa e saí com o visual renovado. Ótimo trabalho, pessoal!',
    author: 'Lucas Ferreira',
    avatarId: 'testimonial-avatar-3',
  },
  {
    quote:
      'Nunca pensei que um corte de cabelo pudesse aumentar tanto a minha autoestima. Equipe fantástica!',
    author: 'Marcos Vinicius',
    avatarId: 'testimonial-avatar-1',
  },
  {
    quote:
      'Serviço de altíssima qualidade. A atenção aos detalhes é o que faz a diferença. Recomendo!',
    author: 'Rafael Souza',
    avatarId: 'testimonial-avatar-2',
  },
];

export function TestimonialsSection() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <AnimatedSection id="testimonials" className="bg-card py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">
              O que nossos clientes dizem
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Opiniões reais de quem confia em nosso trabalho.
            </p>
          </div>
        </div>
        {isClient && (
          <Carousel
            plugins={[
              Autoplay({
                delay: 5000,
                stopOnInteraction: true,
              }),
            ]}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto mt-12"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => {
                const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                return (
                  <CarouselItem key={testimonial.author} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4 h-full">
                      <Card className="border-2 border-transparent bg-background/50 flex flex-col items-center justify-center p-6 text-center shadow-lg hover:shadow-primary/20 transition-shadow duration-300 h-full">
                        <CardContent className="p-0 flex flex-col items-center justify-center">
                          <p className="text-lg italic text-foreground/90 flex-grow">"{testimonial.quote}"</p>
                          <div className="mt-4 flex items-center justify-center gap-4">
                            {avatarImage && (
                              <Avatar>
                                <AvatarImage src={avatarImage.imageUrl} alt={avatarImage.description} data-ai-hint={avatarImage.imageHint} />
                                <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                              </Avatar>
                            )}
                            <span className="font-bold">{testimonial.author}</span>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        )}
      </div>
    </AnimatedSection>
  );
}
