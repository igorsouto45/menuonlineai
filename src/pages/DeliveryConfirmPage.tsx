import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bike, CheckCircle2, Loader2, MapPin, Navigation, RotateCcw, Search, Square } from 'lucide-react';
import { toast } from 'sonner';
import { useDriverLocationSharing, type SharingState } from '@/hooks/useDriverLocationSharing';

interface ActiveDelivery {
  orderId: string;
  token: string;
  customerName: string | null;
  customerAddress: string | null;
  total: number;
  restaurantName: string | null;
}

const sharingLabels: Record<SharingState, string> = {
  idle: 'Localização não compartilhada',
  requesting: 'Aguardando permissão de localização…',
  sharing: 'Compartilhando localização com o cliente',
  denied: 'Permissão de localização negada. Libere nas configurações do navegador.',
  unavailable: 'Este aparelho não oferece localização.',
  error: 'Não foi possível obter a localização. Tentando novamente…',
};

export default function DeliveryConfirmPage() {
  const [code, setCode] = useState('');
  const [delivery, setDelivery] = useState<ActiveDelivery | null>(null);
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);
  const [notFound, setNotFound] = useState<string | null>(null);
  const sharing = useDriverLocationSharing(delivery?.orderId ?? null, delivery?.token ?? null);

  const cleanCode = code.replace(/\D/g, '').slice(0, 4);

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cleanCode.length !== 4) {
      toast.error('Digite o código de 4 dígitos do pedido.');
      return;
    }
    setLoading(true);
    setNotFound(null);
    try {
      const { data, error } = await supabase.rpc('start_delivery_session', { _code: cleanCode });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row?.success || !row.order_id || !row.session_token) {
        setNotFound(row?.message ?? 'Código inválido.');
        return;
      }
      setDelivery({
        orderId: row.order_id,
        token: row.session_token,
        customerName: row.customer_name,
        customerAddress: row.customer_address,
        total: Number(row.total ?? 0),
        restaurantName: row.restaurant_name,
      });
    } catch (err) {
      console.error(err);
      toast.error('Não foi possível iniciar a entrega. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    setConfirming(true);
    try {
      const { data, error } = await supabase.rpc('confirm_delivery_by_code', { _code: cleanCode });
      if (error) throw error;
      const result = Array.isArray(data) ? data[0] : data;
      if (result?.success) {
        sharing.stop();
        setDone(true);
        toast.success('Entrega confirmada! O restaurante já foi avisado.');
      } else {
        toast.error(result?.message || 'Não foi possível confirmar a entrega.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Erro ao confirmar a entrega. Tente novamente.');
    } finally {
      setConfirming(false);
    }
  };

  const reset = () => {
    sharing.stop();
    setCode('');
    setDelivery(null);
    setDone(false);
    setNotFound(null);
  };

  const isSharing = sharing.state === 'sharing' || sharing.state === 'requesting';

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 px-4 py-8">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Bike className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Entregador</h1>
          <p className="mt-1 text-muted-foreground">Digite o código de 4 dígitos do pedido para iniciar a rota</p>
        </div>

        {done ? (
          <Card>
            <CardContent className="space-y-4 pt-6 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
              <p className="text-lg font-semibold">Entrega confirmada!</p>
              <Button onClick={reset} className="w-full gap-2">
                <RotateCcw className="h-4 w-4" /> Nova entrega
              </Button>
            </CardContent>
          </Card>
        ) : !delivery ? (
          <>
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleStart} className="space-y-4">
                  <Input
                    inputMode="numeric"
                    autoFocus
                    aria-label="Código de entrega"
                    placeholder="0000"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="h-16 text-center text-3xl font-bold tracking-[0.5em]"
                  />
                  <Button type="submit" className="w-full gap-2" disabled={loading || cleanCode.length !== 4}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    Iniciar entrega
                  </Button>
                </form>
              </CardContent>
            </Card>
            {notFound && (
              <Card className="border-destructive/40 bg-destructive/5">
                <CardContent className="pt-6 text-center text-sm text-destructive">{notFound}</CardContent>
              </Card>
            )}
          </>
        ) : (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">#{delivery.orderId.slice(0, 8).toUpperCase()} · Em rota</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {delivery.restaurantName && <p className="text-sm text-muted-foreground">{delivery.restaurantName}</p>}
              {delivery.customerName && <p className="font-medium">{delivery.customerName}</p>}
              {delivery.customerAddress && (
                <a
                  className="flex items-start gap-1.5 text-sm text-primary underline-offset-2 hover:underline"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(delivery.customerAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {delivery.customerAddress}
                </a>
              )}
              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="font-bold text-primary">R$ {delivery.total.toFixed(2)}</span>
              </div>

              <div className="rounded-lg bg-secondary/50 p-3 text-sm" role="status">
                <p>{sharingLabels[sharing.state]}</p>
                {sharing.lastSentAt && (
                  <p className="text-xs text-muted-foreground">
                    Última atualização: {sharing.lastSentAt.toLocaleTimeString('pt-BR')}
                  </p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">Mantenha esta página aberta durante a rota.</p>
              </div>

              {isSharing ? (
                <Button variant="outline" onClick={sharing.stop} className="w-full gap-2">
                  <Square className="h-4 w-4" /> Parar de compartilhar
                </Button>
              ) : (
                <Button variant="outline" onClick={sharing.start} className="w-full gap-2">
                  <Navigation className="h-4 w-4" /> Compartilhar localização
                </Button>
              )}

              <Button onClick={handleConfirm} disabled={confirming} className="w-full gap-2" size="lg">
                {confirming ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                Dar baixa como entregue
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
