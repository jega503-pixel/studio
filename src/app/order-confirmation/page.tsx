import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 flex items-center justify-center">
      <Card className="max-w-lg text-center p-8 shadow-xl">
        <CardHeader>
            <div className="mx-auto bg-primary/10 rounded-full p-4 w-24 h-24 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
          <CardTitle className="font-headline text-3xl">¡Gracias por tu pedido!</CardTitle>
          <CardDescription className="text-muted-foreground pt-2">
            Hemos recibido tu pedido y lo estamos procesando. Recibirás un correo electrónico de confirmación en breve.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6">Tu casa está a punto de ser aún más bella.</p>
          <Button asChild>
            <Link href="/">Volver a la tienda</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
