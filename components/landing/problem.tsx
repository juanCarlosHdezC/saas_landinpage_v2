import { AlertTriangle, Clock, Users, CalendarX } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Pierdes clientes por no responder a tiempo",
    description: "El 78% de los clientes elige al negocio que responde primero. Si tardas, pierdes.",
  },
  {
    icon: Users,
    title: "Tu equipo se satura respondiendo mensajes",
    description: "Horas de trabajo manual que podrían automatizarse, liberando a tu equipo para tareas más importantes.",
  },
  {
    icon: CalendarX,
    title: "Tu agenda es un caos",
    description: "Citas duplicadas, cancelaciones sin aviso, horarios mal gestionados. El desorden te cuesta dinero.",
  },
  {
    icon: AlertTriangle,
    title: "Falta de seguimiento a clientes",
    description: "Sin recordatorios automáticos, las inasistencias aumentan y tus ingresos bajan.",
  },
];

export function Problem() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            ¿Te suena familiar?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Estos son los problemas más comunes que enfrentan los negocios que dependen de agendar citas.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative flex gap-4 rounded-xl border border-destructive/20 bg-destructive/5 p-6 transition-all hover:border-destructive/30 hover:bg-destructive/10"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <problem.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{problem.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
