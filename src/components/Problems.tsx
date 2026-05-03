import { Clock, Link2Off, AlertCircle } from "lucide-react";

export function Problems() {
  return (
    <section id="problema" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            El crecimiento de tu negocio no debería romper tus procesos
          </h2>
          <p className="text-lg text-muted-foreground">
            A medida que escalas, las operaciones manuales se vuelven un cuello de botella. ¿Te suenan familiares estos problemas?
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-8 rounded-2xl border border-white/5 bg-accent/30 flex flex-col items-start transition-colors hover:bg-accent/50">
            <div className="p-3 rounded-lg bg-red-500/10 text-red-400 mb-6">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Tareas manuales repetitivas</h3>
            <p className="text-muted-foreground leading-relaxed">
              Tu equipo pierde horas valiosas copiando y pegando datos entre aplicaciones, enviando correos manuales y haciendo trabajo robótico.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-white/5 bg-accent/30 flex flex-col items-start transition-colors hover:bg-accent/50">
            <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400 mb-6">
              <Link2Off className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Software limitante o desconectado</h3>
            <p className="text-muted-foreground leading-relaxed">
              Usas herramientas genéricas que no se adaptan a tu negocio, o tienes múltiples sistemas que no se hablan entre sí, generando silos de información.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-white/5 bg-accent/30 flex flex-col items-start transition-colors hover:bg-accent/50">
            <div className="p-3 rounded-lg bg-yellow-500/10 text-yellow-400 mb-6">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Pérdida de tiempo en operaciones</h3>
            <p className="text-muted-foreground leading-relaxed">
              En lugar de enfocarte en la estrategia y las ventas, estás atrapado en la microgestión y resolviendo problemas operativos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
