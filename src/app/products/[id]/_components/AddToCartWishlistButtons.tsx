"use client"

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Heart, ShoppingCart } from "lucide-react";

type AddToCartWishlistButtonsProps = {
  productId: string;
  productName: string;
}

export default function AddToCartWishlistButtons({ productId, productName }: AddToCartWishlistButtonsProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(productId, 1);
    toast({
      title: 'Añadido al carrito',
      description: `${productName} ha sido añadido a tu carrito.`,
    });
  };

  const handleToggleWishlist = () => {
    toggleWishlist(productId);
    toast({
      title: isInWishlist(productId) ? 'Eliminado de la wishlist' : 'Añadido a la wishlist',
      description: `${productName} ha sido ${isInWishlist(productId) ? 'eliminado de' : 'añadido a'} tu wishlist.`,
    });
  };

  return (
    <div className="flex items-center gap-4">
      <Button size="lg" onClick={handleAddToCart}>
        <ShoppingCart className="mr-2 h-5 w-5" />
        Añadir al Carrito
      </Button>
      <Button size="lg" variant="outline" onClick={handleToggleWishlist} className="px-4">
        <Heart className={cn("h-5 w-5", isInWishlist(productId) && "fill-destructive text-destructive")} />
        <span className="sr-only">Añadir a la wishlist</span>
      </Button>
    </div>
  )
}
