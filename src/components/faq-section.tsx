import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AnimatedSection } from '@/components/animated-section';

const faqs = [
  {
    question: "Como posso agendar um horário?",
    answer: "Você pode agendar diretamente pelo nosso site, clicando em 'Agendar Agora', ou se preferir, pode nos ligar no número (11) 99999-8888. Estamos prontos para te atender!"
  },
  {
    question: "Quais são os horários de funcionamento?",
    answer: "Nossa barbearia funciona de segunda a sábado, das 9h às 20h. Aos domingos estamos fechados para recarregar as energias e afiar as navalhas."
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos as principais formas de pagamento para sua comodidade: dinheiro, cartões de crédito e débito (Visa, Master, Elo) e também Pix."
  },
  {
    question: "Preciso chegar com antecedência?",
    answer: "Recomendamos chegar de 5 a 10 minutos antes do seu horário marcado. Assim você pode relaxar, tomar um café e se preparar para a experiência sem pressa."
  }
];

export function FaqSection() {
  return (
    <AnimatedSection id="faq" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl text-primary">Dúvidas Frequentes</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Tudo o que você precisa saber antes de nos visitar.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </AnimatedSection>
  );
}
