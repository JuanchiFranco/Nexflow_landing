export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 border-t border-white/5 bg-accent/10">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Implementación rápida y sin fricción
          </h2>
          <p className="text-lg text-muted-foreground">
            Nuestro proceso está diseñado para no interrumpir tus operaciones diarias. Te guiamos paso a paso.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-px bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 -z-10"></div>

          <div className="relative text-center">
            <div className="w-16 h-16 mx-auto bg-background border border-blue-500/30 rounded-full flex items-center justify-center text-2xl font-bold text-blue-400 mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              1
            </div>
            <h3 className="text-2xl font-semibold mb-4">Llamada de diagnóstico</h3>
            <p className="text-muted-foreground leading-relaxed">
              Analizamos tus procesos actuales, identificamos cuellos de botella y evaluamos qué herramientas ya usas para entender dónde hay mayor potencial de ahorro.
            </p>
          </div>

          <div className="relative text-center">
            <div className="w-16 h-16 mx-auto bg-background border border-purple-500/30 rounded-full flex items-center justify-center text-2xl font-bold text-purple-400 mb-6 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              2
            </div>
            <h3 className="text-2xl font-semibold mb-4">Diseño de la solución</h3>
            <p className="text-muted-foreground leading-relaxed">
              Creamos una arquitectura técnica personalizada. Te presentamos un mapa visual del flujo automatizado o el diseño del software antes de escribir una línea de código.
            </p>
          </div>

          <div className="relative text-center">
            <div className="w-16 h-16 mx-auto bg-background border border-green-500/30 rounded-full flex items-center justify-center text-2xl font-bold text-green-400 mb-6 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              3
            </div>
            <h3 className="text-2xl font-semibold mb-4">Implementación y optimización</h3>
            <p className="text-muted-foreground leading-relaxed">
              Construimos, probamos y desplegamos. Una vez funcionando, monitoreamos el sistema y hacemos ajustes para asegurar que el rendimiento sea perfecto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
