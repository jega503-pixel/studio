import type { ImagePlaceholder } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  imageId: string;
  category: string;
  specifications: { [key: string]: string };
  materials: string[];
  reviews: {
    id: string;
    author: string;
    rating: number;
    text: string;
    date: string;
  }[];
};

export interface ProductWithImage extends Product {
  image: ImagePlaceholder;
}

export type CartItem = {
  product: ProductWithImage;
  quantity: number;
};
