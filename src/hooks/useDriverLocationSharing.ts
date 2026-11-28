import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

/**
 * Compartilha a localização do entregador enquanto a página estiver aberta.
 * Envia no máximo a cada 10s ou quando houver deslocamento de ~25m,
 * e pede o recálculo da previsão no servidor (que também limita a frequência).
 */

export type SharingState = 'idle' | 'requesting' | 'sharing' | 'denied' | 'unavailable' | 'error';

const MIN_INTERVAL_MS = 10_000;
const MIN_DISTANCE_M = 25;
const ETA_INTERVAL_MS = 60_000;

function distanceMeters(a: GeolocationCoordinates, b: { lat: number; lng: number }): number {
  const R = 6371000;
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dLat = toRad(b.lat - a.latitude);
  const dLng = toRad(b.lng - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function useDriverLocationSharing(orderId: string | null, token: string | null) {
  const [state, setState] = useState<SharingState>('idle');
  const [lastSentAt, setLastSentAt] = useState<Date | null>(null);
  const watchRef = useRef<number | null>(null);
  const lastSentRef = useRef<{ lat: number; lng: number; at: number } | null>(null);
  const lastEtaRef = useRef(0);

  const stop = useCallback(() => {
    if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
    watchRef.current = null;
    setState('idle');
  }, []);

  const start = useCallback(() => {
    if (!orderId || !token) return;
    if (!('geolocation' in navigator)) {
      setState('unavailable');
      return;
    }
    setState('requesting');

    watchRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        setState('sharing');
        const now = Date.now();
        const last = lastSentRef.current;
        const moved = last ? distanceMeters(pos.coords, last) : Infinity;
        if (last && now - last.at < MIN_INTERVAL_MS && moved < MIN_DISTANCE_M) return;

        lastSentRef.current = { lat: pos.coords.latitude, lng: pos.coords.longitude, at: now };
        const { data, error } = await supabase.rpc('update_delivery_location', {
          _order_id: orderId,
          _token: token,
          _lat: pos.coords.latitude,
          _lng: pos.coords.longitude,
          _accuracy: pos.coords.accuracy,
        });
        if (error) {
          console.error('Falha ao enviar localização:', error.message);
          return;
        }
        if (data) setLastSentAt(new Date());

        if (now - lastEtaRef.current > ETA_INTERVAL_MS) {
          lastEtaRef.current = now;
          const { error: etaError } = await supabase.functions.invoke('delivery-eta', {
            body: { orderId, token },
          });
          if (etaError) console.error('Previsão indisponível:', etaError.message);
        }
      },
      (err) => {
        console.error('Erro de localização:', err.message);
        setState(err.code === err.PERMISSION_DENIED ? 'denied' : 'error');
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
  }, [orderId, token]);

  useEffect(() => () => {
    if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
  }, []);

  return { state, lastSentAt, start, stop };
}
