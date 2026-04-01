"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Necesito conocimientos técnicos para usarlo?",
    answer: "No, para nada. El sistema está diseñado para ser súper intuitivo. Te guiamos paso a paso en la configuración inicial y nuestro equipo de soporte está disponible para ayudarte en cualquier momento.",
  },
  {
    question: "¿Funciona con cualquier tipo de negocio?",
    answer: "Sí, el sistema es completamente personalizable. Funciona para consultorios médicos, dentales, estéticas, spas, veterinarias, psicólogos, fisioterapeutas y cualquier negocio que trabaje con citas.",
  },
  {
    question: "¿Se integra con mi sistema actual?",
    answer: "Nuestro sistema funciona de forma independiente, pero también ofrecemos integraciones con los calendarios más populares como Google Calendar y Outlook. Si tienes un sistema específico, contáctanos para evaluar la integración.",
  },
  {
    question: "¿Qué pasa si el bot no puede responder algo?",
    answer: "Cuando el bot detecta que no puede resolver una consulta, automáticamente te notifica para que intervengas. También puedes ver todas las conversaciones en tiempo real y tomar el control cuando quieras.",
  },
  {
    question: "¿Cuánto tiempo toma implementarlo?",
    answer: "La configuración básica toma menos de 30 minutos. Una vez configurado, el bot está listo para recibir y agendar citas automáticamente. Te acompañamos en todo el proceso.",
  },
  {
    question: "¿Qué pasa con mis datos y los de mis pacientes?",
    answer: "La seguridad es nuestra prioridad. Todos los datos están encriptados y cumplimos con las normativas de protección de datos. Nunca compartimos información con terceros.",
  },
];

export function FAQ() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Todo lo que necesitas saber antes de empezar.
          </p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
