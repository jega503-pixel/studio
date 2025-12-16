import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Logo />
              <span className="font-bold font-headline text-xl">Casa Bella</span>
            </Link>
            <p className="text-sm">Accesorios que transforman tu hogar.</p>
          </div>
          <div>
            <h3 className="font-headline text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/wishlist" className="hover:text-primary transition-colors">Wishlist</Link></li>
              <li><Link href="/decor-assist" className="hover:text-primary transition-colors">Decor Assistant</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg mb-4">Ayuda</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-primary transition-colors">Contacto</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Preguntas Frecuentes</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Envíos y Devoluciones</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-lg mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" aria-label="Twitter" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Casa Bella. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
