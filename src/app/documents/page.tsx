'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from '@/components/ui/table';
import { Loader2, Printer, ArrowLeft, CheckCircle } from 'lucide-react';
import Logo from '@/components/layout/Logo';
import { Badge } from '@/components/ui/badge';

// --- Tipus de Dades ---
type DocumentLine = {
  num_factura: string;
  data: string;
  usuari: string;
  fpagament: string;
  concepte: string;
  preu_unitari: string;
  unitats: string;
  iva: string;
  dte: string;
  albara: string;
  estat: string;
};

type User = {
  usuari: string;
  rol: 'admin' | 'administrador' | 'treballador' | 'client';
  empresa: string;
  fiscalid: string;
  adreca: string;
  telefon: string;
};

type Invoice = {
  invoiceNumber: string;
  date: string;
  paymentMethod: string;
  clientData: User;
  status: string;
  lines: {
    concept: string;
    unitPrice: number;
    quantity: number;
    discount: number;
    vatRate: number;
    netTotal: number;
  }[];
  subtotal: number;
  vatSummary: { rate: number; base: number; amount: number }[];
  total: number;
};

const SELLER_DATA = {
    name: "Casa Bella S.L.",
    fiscalId: "B12345678",
    address: "Carrer del Disseny, 123, 08001 Barcelona",
    phone: "+34 930 000 000",
    email: "contacte@casabella.com"
}

const LEGAL_NOTICE = "Inscrita al Registre Mercantil de Barcelona, Tom 1234, Foli 56, Full B-78910. En compliment de la Llei Orgànica de Protecció de Dades, l'informem que les seves dades seran incorporades als nostres fitxers per a la gestió comercial."


export default function DocumentsPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ name: string; company: string } | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    // L'objecte guardat a localStorage té `name`, que correspon a `usuari` a la BD
    setCurrentUser({ name: parsedUser.name, company: parsedUser.company });
  }, [router]);

  useEffect(() => {
    if (!currentUser) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [docsRes, usersRes] = await Promise.all([
          fetch('https://sheetdb.io/api/v1/ou7t1agnjzvh7?sheet=documents'),
          fetch('https://sheetdb.io/api/v1/ou7t1agnjzvh7?sheet=usuaris')
        ]);

        if (!docsRes.ok || !usersRes.ok) {
          throw new Error('Error en la connexió amb la base de dades.');
        }

        const documentLines: DocumentLine[] = await docsRes.json();
        const users: User[] = await usersRes.json();

        const activeUser = users.find(u => u.usuari && u.usuari.trim() === currentUser.name.trim());

        if (!activeUser) {
          throw new Error("No s'ha trobat l'usuari actiu a la base de dades.");
        }

        const userRole = activeUser.rol.toLowerCase();
        const isAdmin = ['admin', 'administrador', 'treballador'].includes(userRole);

        const filteredLines = isAdmin
          ? documentLines
          : documentLines.filter(line => line.usuari && line.usuari.trim() === currentUser.name.trim());

        // Agrupar línies per número de factura
        const groupedInvoices: { [key: string]: DocumentLine[] } = filteredLines.reduce((acc, line) => {
            if(line.num_factura) {
                (acc[line.num_factura] = acc[line.num_factura] || []).push(line);
            }
          return acc;
        }, {} as { [key: string]: DocumentLine[] });


        const processedInvoices: Invoice[] = Object.values(groupedInvoices).map(lines => {
            const firstLine = lines[0];
            const clientData = users.find(u => u.usuari && firstLine.usuari && u.usuari.trim() === firstLine.usuari.trim()) || {} as User;

            let subtotal = 0;
            const vatSummaryMap = new Map<number, { base: number; amount: number }>();

            const invoiceLines = lines.map(line => {
                const unitPrice = parseFloat((line.preu_unitari || '0').replace(',', '.')) || 0;
                const quantity = parseFloat((line.unitats || '0').replace(',', '.')) || 0;
                const discount = parseFloat((line.dte || '0').replace(',', '.')) || 0;
                const vatRate = parseFloat((line.iva || '0').replace(',', '.')) || 0;

                const lineTotal = unitPrice * quantity;
                const discountAmount = lineTotal * (discount / 100);
                const netTotal = lineTotal - discountAmount;
                const vatAmount = netTotal * (vatRate / 100);
                
                subtotal += netTotal;

                const currentVat = vatSummaryMap.get(vatRate) || { base: 0, amount: 0 };
                vatSummaryMap.set(vatRate, {
                    base: currentVat.base + netTotal,
                    amount: currentVat.amount + vatAmount
                });

                return {
                    concept: line.concepte,
                    unitPrice,
                    quantity,
                    discount,
                    vatRate,
                    netTotal,
                };
            });
            
            const vatSummary = Array.from(vatSummaryMap.entries()).map(([rate, data]) => ({ rate, ...data }));
            const totalVat = vatSummary.reduce((acc, item) => acc + item.amount, 0);
            const total = subtotal + totalVat;

            return {
                invoiceNumber: firstLine.num_factura,
                date: firstLine.data,
                paymentMethod: firstLine.fpagament,
                clientData,
                status: firstLine.estat,
                lines: invoiceLines,
                subtotal,
                vatSummary,
                total,
            };
        }).sort((a, b) => {
            if (!a.date || !b.date) return 0;
            const dateA = new Date(a.date.split('/').reverse().join('-'));
            const dateB = new Date(b.date.split('/').reverse().join('-'));
            return dateB.getTime() - dateA.getTime();
        });

        setInvoices(processedInvoices);

      } catch (err: any) {
        setError(err.message || 'Ha sorgit un problema en carregar les dades.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [currentUser, router]);
  
  const handlePrint = () => {
    window.print();
  };

  const getBadgeVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
      if (!status) return 'outline';
      switch (status.toLowerCase()) {
          case 'pagada':
              return 'default';
          case 'pendent':
              return 'secondary';
          case 'anul·lada':
              return 'destructive';
          default:
              return 'outline';
      }
  }

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
        <p className="mt-4 text-muted-foreground">Carregant documents...</p>
      </div>
    );
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8 text-center text-destructive">{error}</div>;
  }
  
  if (selectedInvoice) {
    return (
        <div className="bg-background min-h-screen py-8 px-4">
             <div className="max-w-4xl mx-auto mb-8 flex justify-between items-center print:hidden">
                <Button variant="outline" onClick={() => setSelectedInvoice(null)}>
                    <ArrowLeft className="mr-2" /> Tornar al llistat
                </Button>
                <Button onClick={handlePrint}>
                    <Printer className="mr-2" /> Imprimir PDF
                </Button>
            </div>
            <div id="zona-factura" className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg border text-black">
                <header className="flex justify-between items-start pb-6 border-b">
                    <div className="w-1/2">
                        <Logo />
                        <h1 className="font-headline text-3xl font-bold mt-2 text-gray-800">{SELLER_DATA.name}</h1>
                        <p className="text-sm text-gray-600">{SELLER_DATA.address}</p>
                        <p className="text-sm text-gray-600">{SELLER_DATA.phone} | {SELLER_DATA.email}</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-2xl font-bold uppercase text-primary">Factura</h2>
                        <p className="mt-1 text-gray-700"><strong>Nº:</strong> {selectedInvoice.invoiceNumber}</p>
                        <p className="text-gray-700"><strong>Data:</strong> {selectedInvoice.date ? new Date(selectedInvoice.date.split('/').reverse().join('-')).toLocaleDateString('ca-ES') : ''}</p>
                        {selectedInvoice.status && (
                            <div className="mt-2 flex items-center justify-end gap-2">
                                {selectedInvoice.status.toLowerCase() === 'pagada' && <CheckCircle className="h-5 w-5 text-primary" />}
                                <Badge variant={getBadgeVariant(selectedInvoice.status)} className="capitalize">{selectedInvoice.status}</Badge>
                            </div>
                        )}
                    </div>
                </header>

                <section className="grid grid-cols-2 gap-8 my-8">
                     <div>
                        <h3 className="text-sm font-semibold uppercase text-gray-500">Facturat a:</h3>
                        <p className="font-bold text-lg text-gray-800">{selectedInvoice.clientData.empresa || selectedInvoice.clientData.usuari}</p>
                        <p className="text-gray-700">{selectedInvoice.clientData.fiscalid}</p>
                        <p className="text-gray-700">{selectedInvoice.clientData.adreca}</p>
                        <p className="text-gray-700">{selectedInvoice.clientData.telefon}</p>
                     </div>
                </section>

                <section>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/2 text-gray-600">Concepte</TableHead>
                                <TableHead className="text-right text-gray-600">P. Unitari</TableHead>
                                <TableHead className="text-right text-gray-600">Uds.</TableHead>
                                <TableHead className="text-right text-gray-600">Net</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {selectedInvoice.lines.map((line, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium text-gray-800">{line.concept}</TableCell>
                                    <TableCell className="text-right text-gray-700">{line.unitPrice.toFixed(2)} €</TableCell>
                                    <TableCell className="text-right text-gray-700">{line.quantity}</TableCell>
                                    <TableCell className="text-right text-gray-700">{line.netTotal.toFixed(2)} €</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>

                <section className="flex justify-end mt-8">
                    <div className="w-full md:w-1/2">
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell className="font-semibold text-gray-800">Subtotal</TableCell>
                                    <TableCell className="text-right text-gray-700">{selectedInvoice.subtotal.toFixed(2)} €</TableCell>
                                </TableRow>
                                {selectedInvoice.vatSummary.map(vat => (
                                     <TableRow key={vat.rate}>
                                        <TableCell className="text-gray-700">IVA ({vat.rate}%) sobre {vat.base.toFixed(2)} €</TableCell>
                                        <TableCell className="text-right text-gray-700">{vat.amount.toFixed(2)} €</TableCell>
                                    </TableRow>
                                ))}
                                 <TableRow className="font-bold text-lg bg-gray-100">
                                    <TableCell className="text-gray-900">TOTAL</TableCell>
                                    <TableCell className="text-right text-gray-900">{selectedInvoice.total.toFixed(2)} €</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </section>

                <section className="mt-8">
                     <h3 className="font-semibold mb-2 text-gray-800">Forma de pagament:</h3>
                     <p className="text-gray-700">{selectedInvoice.paymentMethod}</p>
                </section>

                <footer className="mt-12 pt-6 border-t text-center text-xs text-gray-500">
                    <p>{LEGAL_NOTICE}</p>
                </footer>

            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-3xl md:text-4xl">Els Meus Documents</h1>
        <p className="mt-2 text-muted-foreground">Aquí trobaràs un llistat de totes les teves factures.</p>

        <div className="mt-8 space-y-4">
            {invoices.length > 0 ? (
                invoices.map(invoice => (
                    <Card key={invoice.invoiceNumber}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>Factura Nº {invoice.invoiceNumber}</CardTitle>
                                    <CardDescription>Data: {invoice.date ? new Date(invoice.date.split('/').reverse().join('-')).toLocaleDateString('ca-ES') : ''}</CardDescription>
                                    <p className="text-sm text-muted-foreground mt-2">Client: {invoice.clientData.empresa || invoice.clientData.usuari}</p>
                                </div>
                                <div className="text-right space-y-2">
                                    <p className="font-bold text-2xl">{invoice.total.toFixed(2)} €</p>
                                    <div className="flex justify-end items-center gap-2">
                                        {invoice.status && invoice.status.toLowerCase() === 'pagada' && <CheckCircle className="h-5 w-5 text-primary" />}
                                        {invoice.status && <Badge variant={getBadgeVariant(invoice.status)} className="capitalize">{invoice.status}</Badge>}
                                    </div>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                             <Button onClick={() => setSelectedInvoice(invoice)}>Veure Factura</Button>
                        </CardContent>
                    </Card>
                ))
            ) : (
                <p>No s'han trobat factures.</p>
            )}
        </div>
      </div>
    </div>
  );
}
