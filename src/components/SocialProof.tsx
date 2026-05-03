export function SocialProof() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            Empresas que ya optimizaron sus procesos
          </h2>
          <p className="text-lg text-muted-foreground">
            No somos los únicos que creemos en el poder de la automatización.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          <div className="p-8 rounded-2xl border border-white/5 bg-accent/20">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-foreground leading-relaxed mb-6">
              "Antes perdíamos 15 horas a la semana conciliando datos entre Stripe y nuestro CRM. Ahora todo es automático y sin errores. El equipo de Nexflow entendió nuestro problema al instante."
            </p>
            <div>
              <p className="font-semibold text-foreground">Carlos M.</p>
              <p className="text-sm text-muted-foreground">Director de Operaciones, TechFlow</p>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-white/5 bg-accent/20">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-foreground leading-relaxed mb-6">
              "El bot de WhatsApp que nos implementaron atiende al 70% de nuestros clientes de forma autónoma. Nuestras ventas subieron y el equipo de soporte ya no está colapsado."
            </p>
            <div>
              <p className="font-semibold text-foreground">Laura G.</p>
              <p className="text-sm text-muted-foreground">CEO, RetailPlus</p>
            </div>
          </div>

          <div className="p-8 rounded-2xl border border-white/5 bg-accent/20">
            <div className="flex text-yellow-400 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-foreground leading-relaxed mb-6">
              "Teníamos un software viejo que no nos permitía escalar. Nos desarrollaron un dashboard a medida que se integra con todo. Fue la mejor inversión tecnológica del año."
            </p>
            <div>
              <p className="font-semibold text-foreground">Andrés V.</p>
              <p className="text-sm text-muted-foreground">Fundador, LogisticsCorp</p>
            </div>
          </div>
        </div>

        {/* Logos placeholder */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-xl font-bold tracking-widest text-white/80">ACME CORP</div>
          <div className="text-xl font-bold tracking-widest text-white/80">GLOBEX</div>
          <div className="text-xl font-bold tracking-widest text-white/80">SOYLENT</div>
          <div className="text-xl font-bold tracking-widest text-white/80">INITECH</div>
          <div className="text-xl font-bold tracking-widest text-white/80">UMBRELLA</div>
        </div>
      </div>
    </section>
  );
}
