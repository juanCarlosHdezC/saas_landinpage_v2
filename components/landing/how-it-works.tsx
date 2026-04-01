import { MessageCircle, Bot, Calendar } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "El cliente escribe por WhatsApp",
    description: "Tu cliente te contacta como siempre, por WhatsApp. Sin apps nuevas, sin fricción.",
  },
  {
    number: "02",
    icon: Bot,
    title: "El bot responde y agenda",
    description: "Nuestro bot inteligente entiende lo que necesita, muestra disponibilidad y confirma la cita automáticamente.",
  },
  {
    number: "03",
    icon: Calendar,
    title: "Todo se guarda en tu sistema",
    description: "La cita aparece en tu calendario, el paciente queda registrado y recibe recordatorios automáticos.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Así de simple funciona
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Tres pasos. Sin complicaciones. Resultados inmediatos.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden lg:block" />
          
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="inline-flex flex-col items-center">
                  <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                      <step.icon className="h-9 w-9" />
                    </div>
                    <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-background text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="mt-6 text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
