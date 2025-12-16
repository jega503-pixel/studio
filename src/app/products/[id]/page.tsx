import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, StarHalf } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AddToCartWishlistButtons from './_components/AddToCartWishlistButtons';

type ProductDetailPageProps = {
  params: { id: string };
};

export function generateStaticParams() {
  return products.map(product => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === product.imageId);
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;
  
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="w-5 h-5 fill-primary text-primary" />)}
        {halfStar && <StarHalf key="half" className="w-5 h-5 fill-primary text-primary" />}
        {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="w-5 h-5 text-muted-foreground/50" />)}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        
        <div className="flex flex-col">
          <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
              {renderStars(averageRating)}
              <span className="text-muted-foreground text-sm">({product.reviews.length} reviews)</span>
          </div>
          <p className="text-2xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>
          <p className="text-foreground/80 leading-relaxed mb-6">{product.longDescription}</p>

          <AddToCartWishlistButtons productId={product.id} productName={product.name} />

          <Separator className="my-8" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-bold text-md mb-2">Especificaciones</h3>
              <ul className="space-y-1 text-muted-foreground">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <li key={key}><strong>{key}:</strong> {value}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-md mb-2">Materiales</h3>
              <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                {product.materials.map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-headline text-3xl mb-8">Opiniones de Clientes</h2>
        {product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map(review => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg font-body">{review.author}</CardTitle>
                    <div className="flex items-center gap-2">
                      {renderStars(review.rating)}
                      <span className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{review.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Todavía no hay opiniones para este producto. ¡Sé el primero!</p>
        )}
      </div>
    </div>
  );
}
