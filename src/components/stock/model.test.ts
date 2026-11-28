import { describe, expect, it } from 'vitest';
import { changeStock, stockStatus, stockTotal } from './model';
import type { StockProduct } from '@/mocks/estoque';
const product: StockProduct = { id: 1, name: 'Luvas', code: 'EST-001', category: 'Descartáveis', unit: 'caixa', quantity: 10, minimum: 3, cost: 20 };
describe('Stock balance rules', () => {
 it('adds received quantities to the current balance', () => { expect(changeStock([product], 1, 4, 'entrada')[0]?.quantity).toBe(14); });
 it('subtracts withdrawn quantities from the current balance', () => { expect(changeStock([product], 1, 4, 'retirada')[0]?.quantity).toBe(6); });
 it('does not allow negative stock', () => { expect(() => changeStock([product], 1, 11, 'retirada')).toThrow(); });
 it('does not allow nonpositive or fractional movements', () => { for (const amount of [0, -1, 1.5, NaN]) expect(() => changeStock([product], 1, amount, 'entrada')).toThrow(); });
 it('calculates the value of remaining stock', () => { expect(stockTotal([product])).toBe(200); });
 it('marks exhausted and below-minimum stock separately', () => { expect(stockStatus({ ...product, quantity: 0 })).toBe('Sem estoque'); expect(stockStatus({ ...product, quantity: 3 })).toBe('Estoque baixo'); expect(stockStatus(product)).toBe('Em estoque'); });
});