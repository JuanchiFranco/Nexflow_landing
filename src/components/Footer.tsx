import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-blue-500/10 p-1.5 rounded-lg text-blue-400">
                <Logo className="w-5 h-5" />
              </div>
              <span className="font-semibold text-xl tracking-tight">Nexflow</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Ayudamos a empresas a escalar mediante automatización inteligente, integraciones de sistemas y desarrollo de software a medida.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Soluciones</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">Automatización de Procesos</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Integraciones API</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Bots con IA</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Desarrollo a Medida</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Empresa</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#como-funciona" className="hover:text-foreground transition-colors">Cómo Funciona</Link></li>
              <li><Link href="#casos-de-uso" className="hover:text-foreground transition-colors">Casos de Uso</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Testimonios</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6">Contacto</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="mailto:hola@nexflow.com" className="hover:text-foreground transition-colors">hola@nexflow.com</a></li>
              <li><a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">WhatsApp</a></li>
              <li><Link href="https://calendly.com/your-link" className="hover:text-foreground transition-colors">Agendar Llamada</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Nexflow. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacidad</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Términos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
