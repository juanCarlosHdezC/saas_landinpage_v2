"use client";

import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function Solution() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              La solución:{" "}
              <span className="text-primary">Automatización inteligente</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Un sistema que responde instantáneamente, agenda citas sin errores y mantiene tu 
              calendario organizado. Todo mientras duermes, comes o atiendes a tus pacientes.
            </p>
            
            <ul className="mt-8 space-y-4">
              {[
                "Respuestas automáticas en segundos, no en horas",
                "Agendamiento inteligente según tu disponibilidad",
                "Recordatorios automáticos para reducir inasistencias",
                "Panel completo para gestionar todo tu negocio",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            <div className="aspect-video rounded-2xl bg-secondary/50 border overflow-hidden shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/5 to-primary/20">
                <Button
                  size="lg"
                  className="h-16 w-16 rounded-full p-0 shadow-lg hover:scale-105 transition-transform"
                >
                  <Play className="h-7 w-7 ml-1" />
                  <span className="sr-only">Ver video demo</span>
                </Button>
              </div>
              <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-card/90 backdrop-blur p-3 border">
                <div className="text-sm font-medium">Demo: Cómo funciona el bot de WhatsApp</div>
                <div className="text-xs text-muted-foreground mt-1">2:30 minutos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
