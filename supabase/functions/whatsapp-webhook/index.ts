import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface WhatsAppMessage {
  key: {
    remoteJid: string;
    fromMe: boolean;
    id: string;
  };
  message?: {
    conversation?: string;
    extendedTextMessage?: {
      text: string;
    };
  };
  pushName?: string;
}

interface WebhookPayload {
  event: string;
  instance: string;
  data: WhatsAppMessage;
}

// Parse opening hours string like "Seg-Sex: 11h às 23h\nSáb-Dom: 11h às 00h"
const isRestaurantOpen = (openingHours: string | null): { isOpen: boolean; schedule: string } => {
  if (!openingHours) {
    return { isOpen: true, schedule: 'Horário não definido' };
  }

  const now = new Date();
  const brazilTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const currentHour = brazilTime.getHours();
  const currentDay = brazilTime.getDay(); // 0 = Sunday, 6 = Saturday

  // Simple parsing - check if current hour is within typical range
  // This is a simplified version - for production, you'd want more robust parsing
  const lines = openingHours.split('\n');
  
  for (const line of lines) {
    const hourMatch = line.match(/(\d{1,2})h?\s*(?:às|a|-)\s*(\d{1,2})h?/i);
    if (hourMatch) {
      const openHour = parseInt(hourMatch[1]);
      const closeHour = parseInt(hourMatch[2]);
      
      // Check if it's a weekend line
      const isWeekendLine = /s[áa]b|dom|fim\s*de\s*semana/i.test(line);
      const isWeekdayLine = /seg|ter|qua|qui|sex|semana/i.test(line);
      const isWeekend = currentDay === 0 || currentDay === 6;
      
      if ((isWeekend && isWeekendLine) || (!isWeekend && isWeekdayLine) || (!isWeekendLine && !isWeekdayLine)) {
        // Handle overnight hours (e.g., 11h às 00h)
        if (closeHour <= openHour) {
          if (currentHour >= openHour || currentHour < closeHour) {
            return { isOpen: true, schedule: openingHours };
          }
        } else {
          if (currentHour >= openHour && currentHour < closeHour) {
            return { isOpen: true, schedule: openingHours };
          }
        }
      }
    }
  }

  return { isOpen: false, schedule: openingHours };
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const payload: WebhookPayload = await req.json();
    console.log('Received webhook payload:', JSON.stringify(payload, null, 2));

    // Only process incoming messages (not sent by us)
    if (payload.event !== 'messages.upsert' || payload.data?.key?.fromMe) {
      console.log('Ignoring event:', payload.event, 'fromMe:', payload.data?.key?.fromMe);
      return new Response(JSON.stringify({ success: true, ignored: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const message = payload.data?.message?.conversation || 
                    payload.data?.message?.extendedTextMessage?.text;
    
    if (!message) {
      console.log('No message text found');
      return new Response(JSON.stringify({ success: true, noMessage: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const customerPhone = payload.data.key.remoteJid.replace('@s.whatsapp.net', '');
    const customerName = payload.data.pushName || 'Cliente';
    const instanceName = payload.instance;

    console.log(`Processing message from ${customerName} (${customerPhone}): ${message}`);

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Find restaurant by Evolution instance name
    const { data: restaurant, error: restaurantError } = await supabase
      .from('restaurants')
      .select('*')
      .eq('evolution_instance_name', instanceName)
      .single();

    if (restaurantError || !restaurant) {
      console.error('Restaurant not found for instance:', instanceName);
      return new Response(JSON.stringify({ error: 'Restaurant not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // ------------------------------------------------------------------
    // Fluxo simplificado (decisão do dono):
    // 1. Primeira mensagem do cliente → UMA saudação com o link do cardápio.
    // 2. Depois disso o atendente fica em silêncio; o cliente só recebe as
    //    mensagens das etapas do pedido (enviadas pelo Kanban).
    // A saudação volta a ser enviada só após GREETING_COOLDOWN_HOURS sem contato.
    // ------------------------------------------------------------------
    const GREETING_COOLDOWN_HOURS = 12;
    const PUBLIC_APP_URL = 'https://menuonlineai.lovable.app';

    const isOrderMessage = /🛒|total.*R\$|itens?:/i.test(message) && /pedido/i.test(message);

    if (isOrderMessage) {
      // Pedido vindo do cardápio: avisa o painel, sem responder (as etapas são enviadas pelo Kanban).
      await supabase.channel('whatsapp-orders').send({
        type: 'broadcast',
        event: 'new-whatsapp-order',
        payload: { restaurantId: restaurant.id, customerName, customerPhone, message, timestamp: new Date().toISOString() },
      });
      return new Response(JSON.stringify({ success: true, action: 'order_notified' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Decisão do dono (anti-banimento): o número NUNCA responde mensagens soltas.
    // Só há mensagens automáticas depois que o cliente envia o pedido pelo cardápio.
    const AUTO_GREETING_ENABLED = false;
    if (!AUTO_GREETING_ENABLED) {
      return new Response(JSON.stringify({ success: true, action: 'silent' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: greeting } = await supabase
      .from('whatsapp_greetings')
      .select('last_greeted_at')
      .eq('restaurant_id', restaurant.id)
      .eq('customer_phone', customerPhone)
      .maybeSingle();

    const cooldownMs = GREETING_COOLDOWN_HOURS * 60 * 60 * 1000;
    const recentlyGreeted = greeting && Date.now() - new Date(greeting.last_greeted_at).getTime() < cooldownMs;

    if (recentlyGreeted) {
      console.log('Greeting already sent recently; staying silent');
      return new Response(JSON.stringify({ success: true, action: 'silent' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Reserva a saudação ANTES de enviar, para evitar duplicata se chegarem 2 mensagens juntas.
    const nowIso = new Date().toISOString();
    if (greeting) {
      const { data: claimed } = await supabase
        .from('whatsapp_greetings')
        .update({ last_greeted_at: nowIso, updated_at: nowIso })
        .eq('restaurant_id', restaurant.id)
        .eq('customer_phone', customerPhone)
        .eq('last_greeted_at', greeting.last_greeted_at)
        .select('id');
      if (!claimed || claimed.length === 0) {
        return new Response(JSON.stringify({ success: true, action: 'silent' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    } else {
      const { error: insertError } = await supabase
        .from('whatsapp_greetings')
        .insert({ restaurant_id: restaurant.id, customer_phone: customerPhone, last_greeted_at: nowIso });
      if (insertError) {
        // Violação de unicidade = outra mensagem já reservou a saudação.
        return new Response(JSON.stringify({ success: true, action: 'silent' }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    const { isOpen, schedule } = isRestaurantOpen(restaurant.opening_hours);
    const menuUrl = `${PUBLIC_APP_URL}/${restaurant.slug}`;
    const firstName = customerName.split(' ')[0];
    const closedNote = isOpen
      ? ''
      : `\n\n🕐 No momento estamos *fechados*. Nosso horário:\n${schedule}`;

    const responseText =
      `Olá, ${firstName}! 👋 Seja bem-vindo(a) ao *${restaurant.name}*!\n\n` +
      `📲 Faça seu pedido pelo nosso cardápio digital:\n${menuUrl}` +
      closedNote +
      `\n\nAssim que você fizer o pedido, vamos te avisando por aqui cada etapa até a entrega. 😉`;

    if (restaurant.evolution_api_url && restaurant.evolution_api_key) {
      const evoBase = String(restaurant.evolution_api_url).replace(/\/manager\/?$/, '').replace(/\/+$/, '');
      const sendResponse = await fetch(
        `${evoBase}/message/sendText/${encodeURIComponent(restaurant.evolution_instance_name || instanceName)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: restaurant.evolution_api_key },
          body: JSON.stringify({ number: customerPhone, text: responseText }),
        },
      );
      const sendBody = await sendResponse.text();
      if (!sendResponse.ok) {
        console.error(`Failed to send greeting [${sendResponse.status}]: ${sendBody}`);
        // Libera para tentar de novo na próxima mensagem.
        await supabase.from('whatsapp_greetings').delete()
          .eq('restaurant_id', restaurant.id).eq('customer_phone', customerPhone);
      }
    } else {
      console.error('Evolution API credentials not configured for restaurant');
    }

    return new Response(JSON.stringify({ success: true, action: 'greeted' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error processing webhook:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: 'Internal server error', message: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
