import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Minus, Plus, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { buildLocalOrderItem, type LocalLine } from './localOrder';

type Mode = 'dine-in' | 'counter' | 'pickup' | 'delivery';

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  restaurantId: string;
  restaurantName: string;
}

export function NewLocalOrderDialog({ open, onOpenChange, restaurantId, restaurantName }: Props) {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState<Mode>('dine-in');
  const [table, setTable] = useState('');
  const [address, setAddress] = useState('');
  const [areaId, setAreaId] = useState('');
  const [notes, setNotes] = useState('');
  const [notify, setNotify] = useState(false);
  const [search, setSearch] = useState('');
  const [lines, setLines] = useState<LocalLine[]>([]);
  const [saving, setSaving] = useState(false);

  const { data } = useQuery({
    queryKey: ['local-order-catalog', restaurantId],
    enabled: open,
    staleTime: 60_000,
    queryFn: async () => {
      const [p, t, a] = await Promise.all([
        supabase.from('products').select('id,name,price,is_active, product_variations(id,name,price), product_additionals(id,name,price)').eq('restaurant_id', restaurantId).eq('is_active', true).order('name'),
        supabase.from('restaurant_tables').select('table_number').eq('restaurant_id', restaurantId).eq('is_active', true),
        supabase.from('delivery_areas').select('id,name,fee').eq('restaurant_id', restaurantId).eq('is_active', true).order('display_order'),
      ]);
      return { products: p.data ?? [], tables: t.data ?? [], areas: a.data ?? [] };
    },
  });

  const { data: known } = useQuery({
    queryKey: ['local-order-customer', restaurantId, phone.replace(/\D/g, '')],
    enabled: open && phone.replace(/\D/g, '').length >= 10,
    queryFn: async () => {
      const { data } = await supabase.from('customers').select('name,address,neighborhood')
        .eq('restaurant_id', restaurantId).ilike('whatsapp', `%${phone.replace(/\D/g, '').slice(-8)}%`).limit(1).maybeSingle();
      return data;
    },
  });

  const products = useMemo(
    () => (data?.products ?? []).filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [data, search],
  );
  const fee = mode === 'delivery' ? Number(data?.areas.find((a) => a.id === areaId)?.fee ?? 0) : 0;
  const subtotal = lines.reduce((s, l) => s + buildLocalOrderItem(l).subtotal, 0);
  const total = subtotal + fee;

  const reset = () => {
    setName(''); setPhone(''); setTable(''); setAddress(''); setAreaId(''); setNotes(''); setLines([]); setSearch(''); setNotify(false);
  };

  const update = (i: number, patch: Partial<LocalLine>) =>
    setLines((ls) => ls.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  const submit = async () => {
    if (lines.length === 0) return toast({ title: 'Adicione ao menos um produto', variant: 'destructive' });
    if (mode === 'dine-in' && !table) return toast({ title: 'Escolha a mesa', variant: 'destructive' });
    if (mode === 'delivery' && !address.trim()) return toast({ title: 'Informe o endereço', variant: 'destructive' });
    setSaving(true);
    const id = crypto.randomUUID();
    const area = data?.areas.find((a) => a.id === areaId);
    const addr = mode === 'delivery' ? `${address}${area ? ` - ${area.name}` : ''}`
      : mode === 'pickup' ? 'Retirada no local' : mode === 'counter' ? 'Balcão' : `Mesa ${table}`;
    const { error } = await supabase.from('orders').insert({
      id,
      restaurant_id: restaurantId,
      customer_name: name.trim() || (mode === 'dine-in' ? `Mesa ${table}` : 'Cliente balcão'),
      customer_phone: phone.trim() || null,
      customer_address: addr,
      items: lines.map(buildLocalOrderItem),
      total,
      status: 'confirmed',
      notes: [notes.trim(), fee ? `Taxa de entrega: R$ ${fee.toFixed(2)}` : ''].filter(Boolean).join(' | ') || null,
      delivery_mode: mode === 'counter' ? 'pickup' : mode,
      table_number: mode === 'dine-in' ? table : null,
      source: 'local',
    });
    if (error) {
      setSaving(false);
      return toast({ title: 'Erro ao criar pedido', description: error.message, variant: 'destructive' });
    }
    if (notify && phone.trim()) {
      await supabase.functions.invoke('send-whatsapp-notification', {
        body: { orderId: id, restaurantId, customerPhone: phone, customerName: name, status: 'confirmed', restaurantName },
      }).catch(() => undefined);
    }
    setSaving(false);
    toast({ title: 'Pedido local criado', description: 'Já está no Kanban como Confirmado.' });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Novo pedido local</DialogTitle></DialogHeader>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1"><Label htmlFor="lo-phone">WhatsApp (opcional)</Label>
            <Input id="lo-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(11) 99999-9999" />
            {known && <button type="button" className="text-xs text-primary underline" onClick={() => { setName(known.name); if (known.address) setAddress([known.address, known.neighborhood].filter(Boolean).join(', ')); }}>Cliente encontrado: {known.name} — usar dados</button>}
          </div>
          <div className="space-y-1"><Label htmlFor="lo-name">Nome (opcional)</Label>
            <Input id="lo-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1"><Label>Onde</Label>
            <Select value={mode} onValueChange={(v) => setMode(v as Mode)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dine-in">Mesa</SelectItem>
                <SelectItem value="counter">Balcão</SelectItem>
                <SelectItem value="pickup">Retirada</SelectItem>
                <SelectItem value="delivery">Entrega</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {mode === 'dine-in' && (
            <div className="space-y-1"><Label>Mesa</Label>
              <Select value={table} onValueChange={setTable}>
                <SelectTrigger><SelectValue placeholder="Escolha" /></SelectTrigger>
                <SelectContent>{(data?.tables ?? []).map((t) => <SelectItem key={t.table_number} value={t.table_number}>Mesa {t.table_number}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          )}
          {mode === 'delivery' && (<>
            <div className="space-y-1"><Label>Bairro</Label>
              <Select value={areaId} onValueChange={setAreaId}>
                <SelectTrigger><SelectValue placeholder="Escolha" /></SelectTrigger>
                <SelectContent>{(data?.areas ?? []).map((a) => <SelectItem key={a.id} value={a.id}>{a.name} — R$ {Number(a.fee).toFixed(2)}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1 sm:col-span-2"><Label htmlFor="lo-addr">Endereço</Label>
              <Input id="lo-addr" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
          </>)}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lo-search">Produtos</Label>
          <Input id="lo-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar produto" />
          <div className="max-h-40 overflow-y-auto rounded-md border border-border divide-y divide-border">
            {products.map((p) => (
              <button key={p.id} type="button" className="w-full flex justify-between px-3 py-2 text-sm hover:bg-muted text-left"
                onClick={() => setLines((ls) => [...ls, {
                  productId: p.id, name: p.name, basePrice: Number(p.price), quantity: 1,
                  variations: p.product_variations ?? [], additionals: p.product_additionals ?? [],
                  variationId: p.product_variations?.[0]?.id ?? null, additionalIds: [], observation: '',
                }])}>
                <span>{p.name}</span><span className="text-muted-foreground">R$ {Number(p.price).toFixed(2)}</span>
              </button>
            ))}
          </div>
        </div>

        {lines.map((l, i) => (
          <div key={`${l.productId}-${i}`} className="rounded-md border border-border p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">{l.name}</span>
              <div className="flex items-center gap-1">
                <Button size="icon" variant="outline" className="h-7 w-7" aria-label="Diminuir" onClick={() => update(i, { quantity: Math.max(1, l.quantity - 1) })}><Minus className="w-3 h-3" /></Button>
                <span className="w-6 text-center">{l.quantity}</span>
                <Button size="icon" variant="outline" className="h-7 w-7" aria-label="Aumentar" onClick={() => update(i, { quantity: l.quantity + 1 })}><Plus className="w-3 h-3" /></Button>
                <Button size="icon" variant="ghost" className="h-7 w-7" aria-label="Remover" onClick={() => setLines((ls) => ls.filter((_, idx) => idx !== i))}><Trash2 className="w-3 h-3" /></Button>
              </div>
            </div>
            {l.variations.length > 0 && (
              <Select value={l.variationId ?? ''} onValueChange={(v) => update(i, { variationId: v })}>
                <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                <SelectContent>{l.variations.map((v) => <SelectItem key={v.id} value={v.id}>{v.name} — R$ {Number(v.price).toFixed(2)}</SelectItem>)}</SelectContent>
              </Select>
            )}
            {l.additionals.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {l.additionals.map((a) => {
                  const on = l.additionalIds.includes(a.id);
                  return (
                    <Button key={a.id} size="sm" variant={on ? 'default' : 'outline'} className="h-7 text-xs"
                      onClick={() => update(i, { additionalIds: on ? l.additionalIds.filter((x) => x !== a.id) : [...l.additionalIds, a.id] })}>
                      + {a.name} (R$ {Number(a.price).toFixed(2)})
                    </Button>
                  );
                })}
              </div>
            )}
            <Input className="h-8" placeholder="Observação (ex.: sem cebola)" value={l.observation} onChange={(e) => update(i, { observation: e.target.value })} />
          </div>
        ))}

        <div className="space-y-1"><Label htmlFor="lo-notes">Observações / pagamento</Label>
          <Textarea id="lo-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex.: Pagamento em dinheiro, troco para R$ 50" />
        </div>
        <div className="flex items-center gap-2">
          <Switch id="lo-notify" checked={notify} onCheckedChange={setNotify} disabled={!phone.trim()} />
          <Label htmlFor="lo-notify">Avisar o cliente pelo WhatsApp sobre as etapas</Label>
        </div>

        <DialogFooter className="flex-row items-center justify-between sm:justify-between gap-2">
          <span className="font-semibold">Total: R$ {total.toFixed(2)}{fee > 0 && <span className="text-xs text-muted-foreground"> (inclui taxa R$ {fee.toFixed(2)})</span>}</span>
          <Button onClick={submit} disabled={saving}>{saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Lançar pedido</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
