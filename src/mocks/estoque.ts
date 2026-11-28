export type StockProduct = { id: number; name: string; code: string; category: string; unit: string; quantity: number; minimum: number; cost: number };
export type StockMovement = { id: number; productId: number; productName: string; type: 'entrada' | 'retirada'; quantity: number; date: string; responsible: string; note: string };
export const initialStock: StockProduct[] = [
 { id: 1, name: 'Luvas de procedimento', code: 'EST-001', category: 'Descartáveis', unit: 'caixa', quantity: 24, minimum: 10, cost: 32.9 },
 { id: 2, name: 'Máscaras descartáveis', code: 'EST-002', category: 'Descartáveis', unit: 'caixa', quantity: 8, minimum: 10, cost: 18.5 },
 { id: 3, name: 'Resina composta A2', code: 'EST-003', category: 'Materiais clínicos', unit: 'unidade', quantity: 12, minimum: 5, cost: 89.9 },
 { id: 4, name: 'Anestésico local', code: 'EST-004', category: 'Materiais clínicos', unit: 'caixa', quantity: 4, minimum: 5, cost: 125 },
 { id: 5, name: 'Álcool 70%', code: 'EST-005', category: 'Higiene', unit: 'frasco', quantity: 18, minimum: 6, cost: 12.5 },
 { id: 6, name: 'Papel para impressão', code: 'EST-006', category: 'Escritório', unit: 'pacote', quantity: 0, minimum: 3, cost: 26.9 },
];
export const initialWithdrawals: StockMovement[] = [
 { id: 1, productId: 1, productName: 'Luvas de procedimento', type: 'retirada', quantity: 2, date: '2026-11-27', responsible: 'Helena Costa', note: 'Atendimentos do dia' },
 { id: 2, productId: 3, productName: 'Resina composta A2', type: 'retirada', quantity: 1, date: '2026-11-27', responsible: 'Ricardo Mendes', note: 'Reposição da sala 2' },
 { id: 3, productId: 5, productName: 'Álcool 70%', type: 'retirada', quantity: 3, date: '2026-11-28', responsible: 'Camila Rodrigues', note: 'Higienização' },
];
export const stockCategories = ['Descartáveis', 'Materiais clínicos', 'Higiene', 'Escritório', 'Outros'];