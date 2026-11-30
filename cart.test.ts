import { describe, it, expect } from 'vitest';
import { calculateCartTotal, CartItem } from './src/cart';

describe('calculateCartTotal', () => {
  it('return 0 for empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it('calculate total for one product', () => {
    const items: CartItem[] = [
      {
        product: {
          id: 1,
          name: 'Apple',
          price: 5,
          img: '',
          categories: ['fruits'],
          description: '',
        },
        quantity: 4,
      },
    ];
    const result = calculateCartTotal(items);
    expect(result).toBe(20);
  });

  it('calculate total for multiple products', () => {
    const items: CartItem[] = [
      {
        product: {
          id: 1,
          name: 'Apple',
          price: 5,
          img: '',
          categories: ['fruits'],
          description: '',
        },
        quantity: 4,
      },
      {
        product: {
          id: 1,
          name: 'Banana',
          price: 5,
          img: '',
          categories: ['fruits'],
          description: '',
        },
        quantity: 4,
      },
      {
        product: {
          id: 1,
          name: 'Apple',
          price: 5,
          img: '',
          categories: ['fruits'],
          description: '',
        },
        quantity: 4,
      },
    ];
    const result = calculateCartTotal(items);
    expect(result).toBe(60);
  });
});
