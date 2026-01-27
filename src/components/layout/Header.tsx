"use client";

import Link from 'next/link';
import { Menu, ShoppingCart, Search, User, LogOut, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import CartSheet from '@/components/cart/CartSheet';
import Logo from './Logo';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/decor-assist', label: 'Asistente' },
  { href: '/tracking', label: 'Seguimiento' },
];

export default function Header() {
  const { itemCount } = useCart();
  const [isCartOpen, setCartOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{name: string} | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkUser = () => {
      const userData = localStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      } else {
        setUser(null);
      }
    };
    
    checkUser();

    // Afegeix listeners per actualitzar l'estat quan el localStorage canviï
    const handleStorageChange = () => checkUser();
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('local-storage', handleStorageChange); // Listener per l'esdeveniment personalitzat


    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage', handleStorageChange);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('local-storage')); // Notifica a altres components
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 print:hidden">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
            <span className="hidden font-bold sm:inline-block font-headline text-lg tracking-wider">
              CASA BELLA
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Link href="/documents" className="transition-colors hover:text-primary">
                Documents
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="p-4">
                <Link href="/" className="mr-6 flex items-center space-x-2 mb-8" onClick={() => setMobileMenuOpen(false)}>
                  <Logo />
                  <span className="font-bold font-headline text-lg tracking-wider">CASA BELLA</span>
                </Link>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg transition-colors hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {user && (
                    <Link href="/documents" className="text-lg transition-colors hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                      Documents
                    </Link>
                  )}
                  {user ? (
                    <Link href="/dashboard" className="text-lg transition-colors hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                      Dashboard
                    </Link>
                  ): (
                    <Link href="/login" className="text-lg transition-colors hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                      Login
                    </Link>
                  )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
                <span className="sr-only">Buscar</span>
            </Button>

            {user ? (
              <>
                <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
                  <User className="h-5 w-5" />
                  <span className="sr-only">Dashboard</span>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleLogout}>
                  <LogOut className="h-5 w-5" />
                  <span className="sr-only">Tancar Sessió</span>
                </Button>
              </>
            ) : (
                 <Button variant="ghost" size="icon" onClick={() => router.push('/login')}>
                  <User className="h-5 w-5" />
                  <span className="sr-only">Login</span>
                </Button>
            )}
            
            <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)}>
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <Badge variant="destructive" className="absolute top-0 right-0 h-4 w-4 justify-center p-0 text-xs">
                  {itemCount}
                </Badge>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Button>
            <CartSheet open={isCartOpen} onOpenChange={setCartOpen} />
          </div>
        </div>
      </div>
    </header>
  );
}
