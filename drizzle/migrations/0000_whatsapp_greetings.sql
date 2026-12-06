CREATE TABLE public.whatsapp_greetings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  customer_phone text NOT NULL,
  last_greeted_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (restaurant_id, customer_phone)
);
GRANT SELECT ON public.whatsapp_greetings TO authenticated;
GRANT ALL ON public.whatsapp_greetings TO service_role;
ALTER TABLE public.whatsapp_greetings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners view greetings" ON public.whatsapp_greetings FOR SELECT TO authenticated
USING (public.is_restaurant_owner(auth.uid(), restaurant_id));