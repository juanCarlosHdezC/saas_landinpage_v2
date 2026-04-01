import { 
  CalendarDays, 
  Users, 
  Clock, 
  MessageSquare, 
  BarChart3,
  Settings
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Gestión de citas",
    description: "Visualiza, modifica y cancela citas desde un calendario intuitivo. Filtra por servicio, profesional o estado.",
  },
  {
    icon: Users,
    title: "Panel de pacientes",
    description: "Historial completo de cada paciente: citas anteriores, próximas, notas y preferencias.",
  },
  {
    icon: Clock,
    title: "Configuración de horarios",
    description: "Define tu disponibilidad, bloquea fechas especiales y establece duraciones por tipo de servicio.",
  },
  {
    icon: MessageSquare,
    title: "Historial de conversaciones",
    description: "Revisa todas las conversaciones del bot. Interviene cuando sea necesario con un clic.",
  },
  {
    icon: BarChart3,
    title: "Analytics avanzado",
    description: "Métricas de rendimiento: citas agendadas, tasa de conversión, horarios más solicitados y más.",
  },
  {
    icon: Settings,
    title: "Personalización total",
    description: "Configura respuestas, servicios, precios y flujos de conversación según tu negocio.",
  },
];

export function Features() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Un panel completo para{" "}
              <span className="text-primary">controlar todo</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-pretty">
              No solo es un bot. Es un sistema completo de gestión que te da control total sobre tu negocio.
            </p>
            
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative lg:pl-8">
            <div className="rounded-2xl border bg-card p-6 shadow-xl">
              {/* Dashboard preview */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="text-sm text-muted-foreground">Panel de Control</div>
              </div>
              
              {/* Mini calendar */}
              <div className="mb-4 rounded-lg bg-secondary/50 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Abril 2024</span>
                  <div className="flex gap-1">
                    <div className="h-6 w-6 rounded bg-muted" />
                    <div className="h-6 w-6 rounded bg-muted" />
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {["L", "M", "M", "J", "V", "S", "D"].map((day, i) => (
                    <div key={i} className="text-muted-foreground py-1">{day}</div>
                  ))}
                  {Array.from({ length: 30 }, (_, i) => (
                    <div
                      key={i}
                      className={`py-1 rounded ${
                        i === 14 
                          ? "bg-primary text-primary-foreground font-medium" 
                          : [5, 8, 12, 18, 22, 25].includes(i) 
                            ? "bg-primary/20 text-primary" 
                            : ""
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-secondary/50 p-3 text-center">
                  <div className="text-2xl font-bold text-primary">156</div>
                  <div className="text-xs text-muted-foreground">Este mes</div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3 text-center">
                  <div className="text-2xl font-bold text-primary">92%</div>
                  <div className="text-xs text-muted-foreground">Asistencia</div>
                </div>
                <div className="rounded-lg bg-secondary/50 p-3 text-center">
                  <div className="text-2xl font-bold text-primary">4.9</div>
                  <div className="text-xs text-muted-foreground">Calificación</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
