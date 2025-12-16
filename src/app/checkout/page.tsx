"use client"

import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect } from "react";

const checkoutSchema = z.object({
  email: z.string().email({ message: "Por favor, introduce un email válido." }),
  firstName: z.string().min(1, { message: "El nombre es obligatorio." }),
  lastName: z.string().min(1, { message: "El apellido es obligatorio." }),
  address: z.string().min(1, { message: "La dirección es obligatoria." }),
  city: z.string().min(1, { message: "La ciudad es obligatoria." }),
  postalCode: z.string().min(5, { message: "El código postal debe tener 5 dígitos." }).max(5),
  phone: z.string().optional(),
  cardName: z.string().min(1, { message: "El nombre de la tarjeta es obligatorio." }),
  cardNumber: z.string().min(16, { message: "El número de tarjeta debe tener 16 dígitos." }).max(16),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: "El formato debe ser MM/AA." }),
  cardCVC: z.string().min(3, { message: "El CVC debe tener 3 dígitos." }).max(4),
});

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const checkoutImage = PlaceHolderImages.find(p => p.id === 'checkout-image');

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      postalCode: "",
      phone: "",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCVC: "",
    },
  });

  useEffect(() => {
    if(cartItems.length === 0) {
      router.push('/');
    }
  }, [cartItems, router]);


  const onSubmit = (values: z.infer<typeof checkoutSchema>) => {
    console.log("Order submitted:", values);
    clearCart();
    router.push("/order-confirmation");
  };

  if(cartItems.length === 0) {
    return null; // or a loading spinner
  }

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 lg:w-1/2">
        {checkoutImage && (
            <Image 
                src={checkoutImage.imageUrl}
                alt={checkoutImage.description}
                fill
                className="object-cover"
                data-ai-hint={checkoutImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-primary/20"></div>
      </div>
      <div className="relative grid grid-cols-1 lg:grid-cols-2">
        <div className="hidden lg:block">
            <div className="flex flex-col justify-center items-start h-full p-12 text-background">
                <h1 className="font-headline text-5xl mb-4 text-white shadow-lg">Casi listo.</h1>
                <p className="text-xl max-w-md text-white/90 shadow-lg">Completa tu pedido y prepárate para transformar tu hogar.</p>
            </div>
        </div>
        <div className="bg-background p-4 sm:p-8 lg:p-12">
          <Card className="max-w-xl mx-auto shadow-2xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Completa tu Pedido</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-4">Resumen del Pedido</h3>
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <Image src={item.product.image.imageUrl} alt={item.product.name} width={48} height={48} className="rounded" data-ai-hint={item.product.image.imageHint} />
                            <div>
                                <p className="font-medium">{item.product.name}</p>
                                <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between font-bold text-lg">
                  <p>Total</p>
                  <p>${cartTotal.toFixed(2)}</p>
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Información de Contacto y Envío</h3>
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem><FormLabel>Nombre</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                      <FormField control={form.control} name="lastName" render={({ field }) => (
                        <FormItem><FormLabel>Apellido</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                    </div>
                    <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem><FormLabel>Dirección</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="city" render={({ field }) => (
                        <FormItem><FormLabel>Ciudad</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                      <FormField control={form.control} name="postalCode" render={({ field }) => (
                        <FormItem><FormLabel>Código Postal</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Información de Pago</h3>
                     <FormField control={form.control} name="cardName" render={({ field }) => (
                        <FormItem><FormLabel>Nombre en la tarjeta</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                       <FormField control={form.control} name="cardNumber" render={({ field }) => (
                        <FormItem><FormLabel>Número de tarjeta</FormLabel><FormControl><Input placeholder="---- ---- ---- ----" {...field} /></FormControl><FormMessage /></FormItem>
                      )}/>
                      <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="cardExpiry" render={({ field }) => (
                            <FormItem><FormLabel>Expiración (MM/AA)</FormLabel><FormControl><Input placeholder="MM/AA" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="cardCVC" render={({ field }) => (
                            <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="---" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                      </div>
                  </div>
                  
                  <Button type="submit" className="w-full" size="lg" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Procesando...' : `Pagar $${cartTotal.toFixed(2)}`}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
