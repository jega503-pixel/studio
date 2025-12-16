"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { Minus, Plus, X } from 'lucide-react';
import Link from 'next/link';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity: number) => {
    updateQuantity(item.product.id, newQuantity);
  };

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-shrink-0">
        <Image
          src={item.product.image.imageUrl}
          alt={item.product.name}
          width={80}
          height={80}
          className="rounded-md object-cover"
          data-ai-hint={item.product.image.imageHint}
        />
      </div>

      <div className="flex-1">
        <Link href={`/products/${item.product.id}`} className="hover:underline">
            <h3 className="font-medium">{item.product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
        
        <div className="flex items-center gap-2 mt-2">
            <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(item.quantity - 1)}>
                <Minus className="h-3 w-3" />
            </Button>
            <Input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10))}
              className="h-8 w-14 text-center px-1"
            />
            <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => handleQuantityChange(item.quantity + 1)}>
                <Plus className="h-3 w-3" />
            </Button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
        <Button variant="ghost" size="icon" className="text-muted-foreground h-6 w-6" onClick={() => removeFromCart(item.product.id)}>
          <X className="h-4 w-4" />
          <span className="sr-only">Remove item</span>
        </Button>
      </div>
    </div>
  );
}
