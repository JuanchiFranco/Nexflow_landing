import { Blocks, Braces, Sparkles, Code2 } from "lucide-react";

export function Solutions() {
  return (
    <section id="soluciones" className="py-24 border-t border-white/5 bg-gradient-to-b from-background to-accent/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block text-sm font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-4">
            Nuestra Solución
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Conectamos, automatizamos y potenciamos tu empresa
          </h2>
          <p className="text-lg text-muted-foreground">
            Diseñamos e implementamos sistemas a medida para que la tecnología trabaje para ti, no al revés.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-10 max-w-5xl mx-auto">
          <div className="group relative p-8 rounded-3xl border border-white/10 bg-background hover:border-blue-500/30 transition-all duration-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Blocks className="w-24 h-24" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 relative z-10">
              <Blocks className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 relative z-10">Automatización de Procesos</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Conectamos tus flujos de trabajo usando n8n, Zapier y Make. Eliminamos el trabajo manual para que tu equipo se enfoque en aportar valor real.
            </p>
          </div>

          <div className="group relative p-8 rounded-3xl border border-white/10 bg-background hover:border-purple-500/30 transition-all duration-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Braces className="w-24 h-24" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 relative z-10">
              <Braces className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 relative z-10">Integraciones con APIs</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Sincronizamos datos entre cualquier plataforma. Si tiene una API, podemos conectarlo. Tu CRM, ERP y pasarelas de pago hablando el mismo idioma.
            </p>
          </div>

          <div className="group relative p-8 rounded-3xl border border-white/10 bg-background hover:border-green-500/30 transition-all duration-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-2xl hover:shadow-green-500/10 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles className="w-24 h-24" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 mb-6 relative z-10">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 relative z-10">Bots con Inteligencia Artificial</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Implementamos asistentes virtuales inteligentes para WhatsApp y tu sitio web. Atención al cliente 24/7, calificación de leads y respuestas automáticas.
            </p>
          </div>

          <div className="group relative p-8 rounded-3xl border border-white/10 bg-background hover:border-orange-500/30 transition-all duration-300 shadow-[0_0_0_1px_rgba(255,255,255,0.05)] hover:shadow-2xl hover:shadow-orange-500/10 overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Code2 className="w-24 h-24" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 relative z-10">
              <Code2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 relative z-10">Desarrollo de Software a Medida</h3>
            <p className="text-muted-foreground leading-relaxed relative z-10">
              Cuando las herramientas existentes no son suficientes, construimos plataformas, portales de clientes y dashboards internos personalizados para tu negocio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
