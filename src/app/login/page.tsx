'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LoginPage() {
    const router = useRouter();
    const [usuari, setUsuari] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        if (!usuari || !password) {
            setError('Usuari i contrasenya són obligatoris.');
            setIsLoading(false);
            return;
        }

        try {
            // L'URL de l'API per cercar a la pestanya 'usuaris'
            const response = await fetch(`https://sheetdb.io/api/v1/ou7t1agnjzvh7/search?usuari=${encodeURIComponent(usuari)}&password=${encodeURIComponent(password)}&sheet=usuaris`);
            
            if (!response.ok) {
                throw new Error('Error en la connexió amb el servidor.');
            }

            const data = await response.json();

            if (data.length > 0) {
                const user = data[0];
                // Guarda l'identificador correcte ('usuari') per consistència
                localStorage.setItem('user', JSON.stringify({ name: user.usuari, company: user.empresa }));
                window.dispatchEvent(new Event('local-storage')); // Notifica a altres components del canvi
                router.push('/dashboard');
            } else {
                setError('Dades incorrectes. Si us plau, verifica les teves credencials.');
            }
        } catch (err) {
            setError('Ha sorgit un problema. Intenta-ho de nou més tard.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <Card>
          <form onSubmit={handleLogin}>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl">Iniciar Sessió</CardTitle>
              <CardDescription>
                Accedeix al teu compte per continuar.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <div className="space-y-2">
                <Label htmlFor="usuari">Usuari</Label>
                <Input id="usuari" type="text" placeholder="El teu usuari" required value={usuari} onChange={(e) => setUsuari(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contrasenya</Label>
                <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full" type="submit" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Entrar'}
              </Button>
              <div className="text-center text-sm">
                ¿No tienes una cuenta?{' '}
                <Link href="/register" className="underline">
                  Regístrate
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
