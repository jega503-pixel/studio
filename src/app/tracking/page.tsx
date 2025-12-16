"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from "@/components/ui/progress";
import { Loader2, Search, Truck, Package, Home, CheckCircle } from 'lucide-react';

// Tipus per a les dades de l'enviament
type ShipmentStatus = 'Almacén origen' | 'en camino' | 'En entrega' | 'Lliurat';

type Shipment = {
  tracking_code: string;
  origin: string;
  destination: string;
  eta: string;
  location: string;
  status: ShipmentStatus;
};

const statusConfig: Record<ShipmentStatus, { progress: number; color: string; icon: React.ElementType; label: string }> = {
    'Almacén origen': { progress: 10, color: 'bg-yellow-500', icon: Package, label: 'En magatzem' },
    'en camino': { progress: 50, color: 'bg-blue-500', icon: Truck, label: 'En trànsit' },
    'En entrega': { progress: 50, color: 'bg-blue-500', icon: Truck, label: 'En trànsit' }, // Mapped to the same as 'en camino'
    'Lliurat': { progress: 100, color: 'bg-green-500', icon: CheckCircle, label: 'Lliurat' },
};


export default function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!trackingCode) {
      setError('Si us plau, introdueix un codi de seguiment.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setShipment(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/ou7t1agnjzvh7/search?tracking_code=${trackingCode}`);
      if (!response.ok) {
        throw new Error("Error en la connexió amb el servidor.");
      }
      const data: Shipment[] = await response.json();

      if (data.length > 0) {
        setShipment(data[0]);
      } else {
        setError('Codi no trobat. Si us plau, verifica el codi i torna a intentar-ho.');
      }
    } catch (err) {
      setError('Hi ha hagut un problema en recuperar la informació. Intenta-ho de nou més tard.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const currentStatusInfo = shipment ? statusConfig[shipment.status] : null;

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl">Localitza el teu enviament</h1>
        <p className="mt-4 text-muted-foreground">
          Introdueix el teu codi de seguiment per veure l'estat actual del teu paquet.
        </p>
      </div>

      <div className="max-w-lg mx-auto mt-8">
        <div className="flex w-full items-center space-x-2">
          <Input
            type="text"
            placeholder="Escriu el codi de seguiment..."
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="text-base"
          />
          <Button type="submit" onClick={handleSearch} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Search className="h-5 w-5" />
            )}
            <span className="hidden md:inline md:ml-2">Cercar</span>
          </Button>
        </div>

        {error && (
            <p className="mt-4 text-center text-destructive font-medium">{error}</p>
        )}
      </div>

      {isLoading && (
        <div className="flex justify-center mt-12">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      {shipment && currentStatusInfo && (
        <Card className="max-w-3xl mx-auto mt-12 shadow-lg animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-body text-xl md:text-2xl">Resultats per: {shipment.tracking_code}</CardTitle>
            <CardDescription>Estat de l'enviament: <span className={`font-semibold text-primary`}>{currentStatusInfo.label}</span></CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-8">
                <h3 className="font-semibold mb-4 text-center">Progrés de l'Enviament</h3>
                <div className="relative w-full">
                    <Progress value={currentStatusInfo.progress} className={`h-2 ${currentStatusInfo.color}`} />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <div className="flex flex-col items-center">
                            <Package className="h-5 w-5 mb-1"/>
                            <span>En magatzem</span>
                        </div>
                         <div className="flex flex-col items-center">
                            <Truck className="h-5 w-5 mb-1"/>
                            <span>En trànsit</span>
                        </div>
                         <div className="flex flex-col items-center">
                            <Home className="h-5 w-5 mb-1"/>
                            <span>Lliurat</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-muted-foreground">Origen</h4>
                        <p className="text-base">{shipment.origin}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-muted-foreground">Destí</h4>
                        <p className="text-base">{shipment.destination}</p>
                    </div>
                </div>
                 <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-muted-foreground">Ubicació Actual</h4>
                        <p className="text-base">{shipment.location}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-muted-foreground">Data prevista de lliurament (ETA)</h4>
                        <p className="text-base">{shipment.eta}</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
