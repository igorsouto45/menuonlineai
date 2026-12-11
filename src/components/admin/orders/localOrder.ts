export interface PricedOption { id: string; name: string; price: number }

export interface LocalLine {
  productId: string;
  name: string;
  basePrice: number;
  quantity: number;
  variations: PricedOption[];
  additionals: PricedOption[];
  variationId: string | null;
  additionalIds: string[];
  observation: string;
}

/** Converts a line into the order item shape used by the menu (plus name/price for Kanban). */
export function buildLocalOrderItem(l: LocalLine) {
  const variation = l.variations.find((v) => v.id === l.variationId) ?? null;
  const adds = l.additionals.filter((a) => l.additionalIds.includes(a.id));
  const unitPrice = (variation ? Number(variation.price) : l.basePrice) + adds.reduce((s, a) => s + Number(a.price), 0);
  const subtotal = Math.round(unitPrice * l.quantity * 100) / 100;
  return {
    productId: l.productId,
    productName: l.name,
    name: variation ? `${l.name} (${variation.name})` : l.name,
    quantity: l.quantity,
    unitPrice,
    price: unitPrice,
    subtotal,
    variation: variation?.name ?? null,
    additionals: adds.map((a) => a.name),
    observation: l.observation.trim() || null,
  };
}
