import { useEffect, useState } from 'react';
import { Navigation, Timer } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { LiveDeliveryMap } from './LiveDeliveryMap';

interface Tracking {
  lat: number | null;
  lng: number | null;
  location_updated_at: string | null;
  eta_seconds: number | null;
  eta_distance_m: number | null;
  dest_lat: number | null;
  dest_lng: number | null;
  estimated_delivery_at: string | null;
}

const POLL_MS = 15_000;
const STALE_MS = 2 * 60_000;

/** Posição do entregador e previsão de chegada para o cliente. */
export function DeliveryTrackingCard({ orderId }: { orderId: string }) {
  const [tracking, setTracking] = useState<Tracking | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    let active = true;
    const load = async () => {
      const { data, error } = await supabase.rpc('get_delivery_tracking', { _order_id: orderId });
      if (!active) return;
      if (error) {
        console.error('Rastreamento indisponível:', error.message);
        return;
      }
      const row = Array.isArray(data) ? data[0] : data;
      setTracking((row as Tracking | undefined) ?? null);
      setNow(Date.now());
    };
    load();
    const id = window.setInterval(load, POLL_MS);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, [orderId]);

  if (!tracking) return null;

  const driver = tracking.lat !== null && tracking.lng !== null ? { lat: tracking.lat, lng: tracking.lng } : null;
  const destination =
    tracking.dest_lat !== null && tracking.dest_lng !== null ? { lat: tracking.dest_lat, lng: tracking.dest_lng } : null;
  const updatedAt = tracking.location_updated_at ? new Date(tracking.location_updated_at) : null;
  const stale = !updatedAt || now - updatedAt.getTime() > STALE_MS;
  const arrival = tracking.estimated_delivery_at ? new Date(tracking.estimated_delivery_at) : null;
  const minutesLeft = arrival ? Math.max(1, Math.round((arrival.getTime() - now) / 60000)) : null;

  return (
    <Card className="border-primary/30">
      <CardContent className="space-y-3 pt-6">
        <div className="flex items-center gap-2">
          <Timer className="h-5 w-5 text-primary" />
          {minutesLeft !== null ? (
            <p className="font-semibold">
              Chegada aproximada em ~{minutesLeft} min
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                ({arrival?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })})
              </span>
            </p>
          ) : (
            <p className="font-semibold">Calculando previsão de chegada…</p>
          )}
        </div>
        {driver ? (
          <LiveDeliveryMap driver={driver} destination={destination} />
        ) : (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Navigation className="h-4 w-4" /> O entregador ainda não compartilhou a localização.
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          {updatedAt
            ? `${stale ? 'Localização desatualizada · ' : ''}Atualizado às ${updatedAt.toLocaleTimeString('pt-BR')}`
            : 'Aguardando localização'}
          {' · '}A previsão é aproximada e pode variar com o trânsito.
        </p>
      </CardContent>
    </Card>
  );
}
