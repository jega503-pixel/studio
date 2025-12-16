"use client";

import { useWishlist } from '@/context/wishlist-context';
import ProductCard from '@/components/products/ProductCard';
import { Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WishlistPage() {
  const { wishlistItems } = useWishlist();

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl mb-8 text-center">Tu Wishlist</h1>
      
      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlistItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="font-headline text-2xl mb-2">Tu wishlist está vacía</h2>
          <p className="text-muted-foreground mb-6">Añade tus productos favoritos para verlos aquí.</p>
          <Button asChild>
            <Link href="/">Explorar productos</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
