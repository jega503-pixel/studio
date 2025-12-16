"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import CartItem from './CartItem';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { cartItems, cartTotal } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-6">
          <SheetTitle>Tu Carrito</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          <ScrollArea className="h-full">
            <div className="pr-6">
              {cartItems.length > 0 ? (
                <div className="flex flex-col gap-4 py-4">
                  {cartItems.map(item => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingCart className="h-16 w-16 text-muted-foreground mb-4" />
                    <h3 className="font-headline text-lg">Tu carrito está vacío</h3>
                    <p className="text-muted-foreground">¡Añade algunos productos para empezar!</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        {cartItems.length > 0 && (
          <SheetFooter className="px-6 py-4 bg-secondary mt-auto">
            <div className="w-full">
                <div className="flex justify-between text-base font-medium text-secondary-foreground mb-4">
                    <p>Subtotal</p>
                    <p>${cartTotal.toFixed(2)}</p>
                </div>
                <Button asChild className="w-full" onClick={() => onOpenChange(false)}>
                    <Link href="/checkout">Ir a Pagar</Link>
                </Button>
                <div className="mt-4 flex justify-center text-center text-sm text-muted-foreground">
                    <p>
                        o{' '}
                        <button
                            type="button"
                            className="font-medium text-primary hover:text-primary/80"
                            onClick={() => onOpenChange(false)}
                        >
                            Continuar Comprando <span aria-hidden="true"> &rarr;</span>
                        </button>
                    </p>
                </div>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
