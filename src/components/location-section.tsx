import { MapPin, Phone } from 'lucide-react';
import { AnimatedSection } from '@/components/animated-section';

export function LocationSection() {
  return (
    <AnimatedSection id="location" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Nossa Localização</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Venha nos visitar e desfrutar de uma experiência única.
            </p>
          </div>
          <div className="mt-8 flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="flex items-center gap-4">
              <MapPin className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-bold">Endereço</h3>
                <p className="text-muted-foreground">Rua Fictícia, 123 - Bairro Imaginário</p>
                <p className="text-muted-foreground">Cidade Exemplo, EX</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-bold">Contato</h3>
                <p className="text-muted-foreground">(11) 99999-8888</p>
                <p className="text-muted-foreground">contato@barbaenavalha.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
