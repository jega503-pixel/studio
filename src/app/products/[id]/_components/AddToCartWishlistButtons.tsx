"use client"

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart } from "lucide-react";

type AddToCartWishlistButtonsProps = {
  productId: string;
  productName: string;
}

export default function AddToCartWishlistButtons({ productId, productName }: AddToCartWishlistButtonsProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(productId, 1);
    toast({
      title: 'Añadido al carrito',
      description: `${productName} ha sido añadido a tu carrito.`,
    });
  };

  return (
    <div className="flex items-center gap-4">
      <Button size="lg" onClick={handleAddToCart}>
        <ShoppingCart className="mr-2 h-5 w-5" />
        Añadir al Carrito
      </Button>
    </div>
  )
}
