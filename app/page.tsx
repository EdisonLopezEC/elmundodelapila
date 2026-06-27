import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Simple Header */}
      <header className="fixed top-0 w-full z-50 glass">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-black text-xl tracking-tighter text-foreground">
            EL MUNDO <span className="text-primary-500">DE LA PILA</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#productos" className="hover:text-primary-500 transition-colors">Productos</a>
            <a href="#nosotros" className="hover:text-primary-500 transition-colors">Nosotros</a>
            <a href="#contacto" className="text-primary-500 font-bold transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      <Hero />
      <Products />
      <About />
      <Contact />

      {/* Footer */}
      <footer className="bg-black/20 text-foreground/50 py-8 text-center text-sm border-t border-foreground/10">
        <p>&copy; {new Date().getFullYear()} El Mundo de la Pila. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
