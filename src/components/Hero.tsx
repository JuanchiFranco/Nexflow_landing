import Link from "next/link";
import { ArrowRight, Bot, Workflow, Webhook } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
      
      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400 mb-8 backdrop-blur-sm">
          Automatización inteligente & Desarrollo a medida
        </div>
        
        <h1 className="max-w-4xl mx-auto text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent">
          Automatiza tus procesos y crea <br className="hidden md:block" /> software a la medida de tu negocio.
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
          Diseñamos sistemas automatizados, integramos tus herramientas favoritas y creamos software a medida para que tu equipo deje de hacer trabajo manual.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link 
            href="#contacto" 
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full text-base font-medium transition-colors bg-white text-black hover:bg-white/90 h-12 px-8 py-3"
          >
            Agendar llamada gratuita
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link 
            href="https://wa.me/1234567890" 
            target="_blank"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full text-base font-medium transition-colors border border-white/10 bg-white/5 hover:bg-white/10 h-12 px-8 py-3 text-white backdrop-blur-sm"
          >
            Chatear por WhatsApp
          </Link>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10 rounded-xl" />
          <div className="rounded-xl border border-white/10 bg-accent/50 backdrop-blur-md p-2 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent opacity-50" />
            <div className="rounded-lg bg-background/80 border border-white/5 p-8 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-0">
              {/* Mockup elements */}
              <div className="flex flex-col gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Webhook className="w-5 h-5 text-blue-400" />
                  <div className="h-4 w-24 bg-white/10 rounded"></div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded"></div>
                <div className="h-2 w-3/4 bg-white/5 rounded"></div>
              </div>
              <div className="flex flex-col gap-4 p-4 rounded-lg bg-white/5 border border-white/5 opacity-80">
                <div className="flex items-center gap-3 mb-2">
                  <Workflow className="w-5 h-5 text-purple-400" />
                  <div className="h-4 w-24 bg-white/10 rounded"></div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded"></div>
                <div className="h-2 w-2/3 bg-white/5 rounded"></div>
              </div>
              <div className="flex flex-col gap-4 p-4 rounded-lg bg-white/5 border border-white/5 opacity-60">
                <div className="flex items-center gap-3 mb-2">
                  <Bot className="w-5 h-5 text-green-400" />
                  <div className="h-4 w-24 bg-white/10 rounded"></div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded"></div>
                <div className="h-2 w-4/5 bg-white/5 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
