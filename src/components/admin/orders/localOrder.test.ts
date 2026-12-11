import { describe, it, expect } from 'vitest';
import { buildLocalOrderItem } from './localOrder';

describe('buildLocalOrderItem', () => {
  it('soma variação e adicionais vezes a quantidade', () => {
    const item = buildLocalOrderItem({
      productId: 'p', name: 'X-Burger', basePrice: 20, quantity: 2,
      variations: [{ id: 'g', name: 'Grande', price: 25 }],
      additionals: [{ id: 'b', name: 'Bacon', price: 4 }, { id: 'c', name: 'Cheddar', price: 3 }],
      variationId: 'g', additionalIds: ['b'], observation: '',
    });
    expect(item.unitPrice).toBe(29);
    expect(item.subtotal).toBe(58);
  });
});
