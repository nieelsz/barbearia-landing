import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AnimatedSection } from '@/components/animated-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    name: 'Corte Social',
    price: 'R$ 50',
    description: 'Estilo clássico e versátil, executado com precisão para um visual impecável no dia a dia.',
    imageId: 'service-corte',
  },
  {
    name: 'Barba Terapia',
    price: 'R$ 40',
    description: 'Um tratamento completo para sua barba com toalhas quentes, óleos essenciais e modelagem precisa.',
    imageId: 'service-barba',
  },
  {
    name: 'Combo Premium',
    price: 'R$ 80',
    description: 'A experiência completa: corte de cabelo e barba terapia para um visual renovado e marcante.',
    imageId: 'service-combo',
  },
];

export function ServicesSection() {
  return (
    <AnimatedSection id="services" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Nossos Serviços</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Oferecemos uma gama de serviços premium para garantir que você saia com a sua melhor aparência.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          {services.map((service) => {
            const image = PlaceHolderImages.find(p => p.id === service.imageId);
            return (
              <Card key={service.name} className="overflow-hidden border-2 border-border/80 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1">
                {image && (
                  <CardContent className="p-0">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      width={400}
                      height={300}
                      className="object-cover w-full aspect-[4/3]"
                    />
                  </CardContent>
                )}
                <CardHeader>
                  <div className="flex justify-between items-baseline">
                    <CardTitle className="font-headline text-xl">{service.name}</CardTitle>
                    <p className="text-lg font-bold text-primary">{service.price}</p>
                  </div>
                  <CardDescription className="pt-2">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
