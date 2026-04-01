import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dra. María González",
    role: "Dentista - Clínica Dental Sonrisas",
    content: "Desde que implementamos el bot, las cancelaciones bajaron un 60%. Mis pacientes aman la facilidad de agendar por WhatsApp.",
    rating: 5,
  },
  {
    name: "Dr. Carlos Ramírez",
    role: "Fisioterapeuta - Centro Rehabilita",
    content: "Mi recepcionista ahora se enfoca en atender pacientes en lugar de responder mensajes todo el día. Ha sido un cambio radical.",
    rating: 5,
  },
  {
    name: "Lic. Ana Martínez",
    role: "Psicóloga - Consultorio Mente Sana",
    content: "El panel es súper intuitivo. Puedo ver todas mis citas, pacientes y conversaciones en un solo lugar. Lo recomiendo al 100%.",
    rating: 5,
  },
];

const logos = [
  "Clínica Dental Plus",
  "Centro Médico Vida",
  "Fisioterapia Integral",
  "Salud Mental MX",
  "Estética Bella",
  "Veterinaria Pet Care",
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Más de 500 negocios ya automatizan sus citas con nosotros.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-none shadow-md">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Logos */}
        <div className="mt-16">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Empresas que confían en nosotros
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
