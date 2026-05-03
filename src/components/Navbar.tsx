import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="bg-blue-500/10 p-1.5 rounded-lg text-blue-400">
            <Logo className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight">Nexflow</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#problema" className="hover:text-foreground transition-colors">Problema</Link>
          <Link href="#soluciones" className="hover:text-foreground transition-colors">Soluciones</Link>
          <Link href="#casos-de-uso" className="hover:text-foreground transition-colors">Casos de Uso</Link>
          <Link href="#como-funciona" className="hover:text-foreground transition-colors">Proceso</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="#contacto" 
            className="hidden sm:inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-white text-black hover:bg-white/90 h-9 px-4 py-2"
          >
            Agendar Llamada
          </Link>
        </div>
      </div>
    </header>
  );
}
