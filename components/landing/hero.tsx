"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Play, Clock, Bot, Calendar, BarChart3 } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/1234567890?text=Hola%2C%20quiero%20información%20sobre%20el%20sistema%20de%20citas%20por%20WhatsApp";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/30 pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
              <Clock className="mr-1.5 h-3 w-3" />
              Funciona 24/7 sin intervención humana
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl text-balance">
              Automatiza tus citas por WhatsApp y{" "}
              <span className="text-primary">deja de perder clientes</span>
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Un bot inteligente que responde, agenda y organiza todas tus citas automáticamente. 
              Mientras tú te enfocas en lo importante, nosotros nos encargamos del resto.
            </p>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="h-12 px-8 text-base" asChild>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Agendar demo por WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                <Play className="mr-2 h-5 w-5" />
                Ver cómo funciona
              </Button>
            </div>
            
            <div className="mt-10 flex items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span>Sin configuración técnica</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span>Prueba gratuita</span>
              </div>
            </div>
          </div>
          
          <div className="relative lg:pl-8">
            <div className="relative mx-auto max-w-lg">
              {/* Dashboard mockup */}
              <div className="rounded-2xl border bg-card p-4 shadow-2xl shadow-primary/10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm font-medium">Citas de hoy</div>
                        <div className="text-xs text-muted-foreground">12 confirmadas</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary">12</div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center gap-3">
                      <Bot className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm font-medium">Conversaciones</div>
                        <div className="text-xs text-muted-foreground">Últimas 24h</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary">47</div>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm font-medium">Tasa de conversión</div>
                        <div className="text-xs text-muted-foreground">Este mes</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary">89%</div>
                  </div>
                </div>
              </div>
              
              {/* WhatsApp chat mockup */}
              <div className="absolute -bottom-6 -left-6 w-64 rounded-2xl border bg-card p-4 shadow-xl">
                <div className="flex items-center gap-3 mb-3 pb-3 border-b">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">AgendaBot</div>
                    <div className="text-xs text-primary">En línea</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="rounded-lg rounded-tl-none bg-secondary/70 p-2 text-xs max-w-[85%]">
                    ¡Hola! 👋 Soy el asistente virtual. ¿En qué puedo ayudarte?
                  </div>
                  <div className="rounded-lg rounded-tr-none bg-primary text-primary-foreground p-2 text-xs ml-auto max-w-[85%]">
                    Quiero agendar una cita
                  </div>
                  <div className="rounded-lg rounded-tl-none bg-secondary/70 p-2 text-xs max-w-[85%]">
                    ¡Perfecto! Tengo disponibilidad mañana a las 10:00 o 15:00. ¿Cuál prefieres?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
