import { Card, CardContent } from "@/components/ui/card";
import { 
  Clock, 
  TrendingDown, 
  Smile, 
  TrendingUp, 
  Database,
  Zap
} from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Agenda automática 24/7",
    description: "Tu negocio nunca duerme. Acepta citas a cualquier hora, cualquier día, sin intervención humana.",
  },
  {
    icon: TrendingDown,
    title: "Reduce carga operativa",
    description: "Libera a tu equipo de tareas repetitivas. Menos tiempo respondiendo mensajes, más tiempo atendiendo pacientes.",
  },
  {
    icon: Smile,
    title: "Mejora experiencia del cliente",
    description: "Respuestas instantáneas, confirmaciones automáticas y recordatorios. Tus clientes lo amarán.",
  },
  {
    icon: TrendingUp,
    title: "Incrementa citas efectivas",
    description: "Menos cancelaciones, menos no-shows. Los recordatorios automáticos aumentan la asistencia hasta un 40%.",
  },
  {
    icon: Database,
    title: "Centraliza toda la información",
    description: "Pacientes, citas, conversaciones, todo en un solo lugar. Accede desde cualquier dispositivo.",
  },
  {
    icon: Zap,
    title: "Implementación inmediata",
    description: "Sin complicaciones técnicas. Configura tu bot en minutos y empieza a recibir citas automáticamente.",
  },
];

export function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Todo lo que necesitas para{" "}
            <span className="text-primary">crecer tu negocio</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Un sistema completo que transforma la manera en que gestionas tus citas y pacientes.
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-foreground text-lg">{benefit.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
