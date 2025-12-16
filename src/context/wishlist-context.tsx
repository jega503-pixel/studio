"use client";

import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ProductWithImage } from '@/lib/types';


interface WishlistContextType {
  wishlistIds: string[];
  wishlistItems: ProductWithImage[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  itemCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlistIds, setWishlistIds] = useLocalStorage<string[]>('wishlist', []);

  const toggleWishlist = (productId: string) => {
    setWishlistIds(prevIds =>
      prevIds.includes(productId)
        ? prevIds.filter(id => id !== productId)
        : [...prevIds, productId]
    );
  };

  const isInWishlist = (productId: string) => {
    return wishlistIds.includes(productId);
  };

  const wishlistItems = useMemo(() => {
    return wishlistIds.map(id => {
      const product = products.find(p => p.id === id);
      if(!product) return null;
      const image = PlaceHolderImages.find(img => img.id === product.imageId);
      if(!image) return null;
      return { ...product, image };
    }).filter((p): p is ProductWithImage => p !== null);
  }, [wishlistIds]);

  const itemCount = wishlistIds.length;

  return (
    <WishlistContext.Provider value={{ wishlistIds, wishlistItems, toggleWishlist, isInWishlist, itemCount }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
