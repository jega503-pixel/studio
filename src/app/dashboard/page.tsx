'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

type User = {
  name: string;
  company: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      // If not, redirect to login page
      router.push('/login');
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    // Clear localStorage and redirect to login
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('local-storage')); // Notify header of the change
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // Avoid showing anything while redirecting
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Benvingut a la teva zona privada, {user.name}!</CardTitle>
          <CardDescription>Aquest és el teu panell de control personalitzat.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>Aquí pots gestionar la informació del teu compte i les teves preferències.</p>
          <div>
            <p className="font-semibold">Empresa:</p>
            <p>{user.company}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Sortir
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
