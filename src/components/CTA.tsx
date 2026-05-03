import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contacto" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-blue-500/5 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/20 blur-[120px] rounded-full -z-10" />
      
      <div className="container mx-auto px-6 text-center">
        <h2 className="max-w-3xl mx-auto text-4xl md:text-5xl font-bold mb-8 tracking-tight">
          Deja de limitarte con software enlatado y tareas manuales.
        </h2>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-12">
          Hablemos sobre tus procesos actuales y descubramos cómo la automatización y el desarrollo a medida pueden escalar tu empresa.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="https://calendly.com/your-link" 
            target="_blank"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full text-base font-medium transition-colors bg-blue-500 text-white hover:bg-blue-600 h-14 px-8 py-3 shadow-[0_0_40px_rgba(59,130,246,0.3)] hover:shadow-[0_0_60px_rgba(59,130,246,0.5)]"
          >
            Agendar llamada gratuita
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link 
            href="https://wa.me/1234567890" 
            target="_blank"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full text-base font-medium transition-colors border border-white/10 bg-background hover:bg-accent h-14 px-8 py-3"
          >
            Chatear por WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
