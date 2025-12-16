"use client"

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { GenerateDecorSuggestionsOutput } from "@/ai/flows/generate-decor-suggestions";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Markdown from 'react-markdown';
import { useCart } from "@/context/cart-context";
import { Checkbox } from "@/components/ui/checkbox";

const FormSchema = z.object({
  productSelections: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "Tienes que seleccionar al menos un producto.",
  }),
  userPreferences: z.string().min(10, {
    message: "Por favor, describe tus preferencias con al menos 10 caracteres.",
  }),
});

export default function DecorAssistPage() {
  const { cartItems } = useCart();
  const [suggestions, setSuggestions] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      productSelections: [],
      userPreferences: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setSuggestions("");
    try {
      const response = await fetch('/api/generate-decor-suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('La respuesta de la red no fue correcta');
      }

      const result: GenerateDecorSuggestionsOutput = await response.json();
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error("Error generating suggestions:", error);
      setSuggestions("Lo sentimos, ha ocurrido un error al generar las sugerencias. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="text-center">
        <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl">Asistente de Decoración IA</h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          ¿No estás seguro de cómo combinar tus piezas favoritas? Selecciona productos de tu carrito y cuéntanos sobre tu espacio. Nuestra IA creará sugerencias de decoración personalizadas para ti.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Crea tu consulta</CardTitle>
            <CardDescription>Selecciona productos y describe tu estilo.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="productSelections"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Productos de tu Carrito</FormLabel>
                        <FormDescription>
                          Selecciona los productos para los que quieres sugerencias.
                        </FormDescription>
                      </div>
                      {cartItems.length > 0 ? (
                        <ScrollArea className="h-48 rounded-md border p-4">
                          {cartItems.map((item) => (
                            <FormField
                              key={item.product.id}
                              control={form.control}
                              name="productSelections"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={item.product.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(item.product.name)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, item.product.name])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== item.product.name
                                                )
                                              );
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      {item.product.name}
                                    </FormLabel>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                        </ScrollArea>
                      ) : (
                        <p className="text-sm text-muted-foreground">Tu carrito está vacío. Añade productos para seleccionarlos aquí.</p>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="userPreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tus Preferencias</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ej: Tengo un salón pequeño con mucha luz natural. Me gusta el estilo moderno de mediados de siglo y quiero un ambiente acogedor y funcional..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Describe el tipo de habitación, el estilo que te gusta y cualquier otra cosa que nos ayude a darte las mejores ideas.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generar Sugerencias
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Sugerencias de la IA</CardTitle>
            <CardDescription>Aquí aparecerán tus recomendaciones personalizadas.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ScrollArea className="h-full max-h-[500px] pr-4 -mr-4">
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Generando ideas para tu espacio...</p>
                </div>
              )}
              {suggestions && (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <Markdown>{suggestions}</Markdown>
                </div>
              )}
              {!isLoading && !suggestions && (
                 <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Wand2 className="h-12 w-12 mb-4" />
                    <p>Tus sugerencias de decoración aparecerán aquí.</p>
                 </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
