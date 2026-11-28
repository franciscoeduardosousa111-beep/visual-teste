import type { StockProduct } from '@/mocks/estoque';
export function stockStatus(product: StockProduct) { return product.quantity === 0 ? 'Sem estoque' : product.quantity <= product.minimum ? 'Estoque baixo' : 'Em estoque'; }
export function changeStock(products: StockProduct[], id: number, quantity: number, type: 'entrada' | 'retirada') {
 const product = products.find(item => item.id === id);
 if (!product || !Number.isInteger(quantity) || quantity <= 0) throw new Error('Informe uma quantidade inteira maior que zero.');
 if (type === 'retirada' && quantity > product.quantity) throw new Error('A quantidade solicitada é maior que o saldo disponível.');
 return products.map(item => item.id === id ? { ...item, quantity: item.quantity + (type === 'entrada' ? quantity : -quantity) } : item);
}
export function stockTotal(products: StockProduct[]) { return products.reduce((total, product) => total + product.quantity * product.cost, 0); }