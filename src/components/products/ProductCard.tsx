"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';
import { useWishlist } from '@/context/wishlist-context';
import type { ProductWithImage } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ProductCardProps {
  product: import('@/lib/products').products[0];
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();
  
  const image = PlaceHolderImages.find(img => img.id === product.imageId);
  
  if(!image) {
    return null;
  }
  const productWithImage: ProductWithImage = { ...product, image };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product.id, 1);
    toast({
      title: 'Añadido al carrito',
      description: `${product.name} ha sido añadido a tu carrito.`,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
    toast({
      title: isInWishlist(product.id) ? 'Eliminado de la wishlist' : 'Añadido a la wishlist',
      description: `${product.name} ha sido ${isInWishlist(product.id) ? 'eliminado de' : 'añadido a'} tu wishlist.`,
    });
  };

  return (
    <Card className="group overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0">
          <div className="relative aspect-square">
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
            <Button
              size="icon"
              className={cn(
                "absolute top-3 right-3 rounded-full bg-background/70 hover:bg-background text-foreground",
                isInWishlist(product.id) && "text-destructive"
              )}
              onClick={handleToggleWishlist}
            >
              <Heart className={cn("h-5 w-5", isInWishlist(product.id) && "fill-current")} />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-body text-lg leading-tight mb-2">{product.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
          <Button onClick={handleAddToCart} variant="outline">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Añadir
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
