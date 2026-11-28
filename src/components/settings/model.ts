import type { VerticalKey } from '@/config/verticals';
import type { ListItem } from '@/mocks/ajustes';
export function catalogTitle(key: VerticalKey) { return key === 'restaurante' || key === 'padaria' ? 'Cardápio' : key === 'loja' ? 'Produtos' : 'Serviços'; }
export function saveListItem(items: ListItem[], item: ListItem) {
 const exists = items.some(current => current.id === item.id);
 const next = exists ? items.map(current => current.id === item.id ? item : current) : [...items, item];
 return next.map(current => item.default && current.id !== item.id ? { ...current, default: false } : current);
}
export function messagePreview(text: string, professional: string) {
 const examples: Record<string, string> = { nome: 'Mariana', profissional: professional, data: '30/11/2026', hora: '09:00' };
 return text.replace(/\{(nome|profissional|data|hora)\}/g, (match, key: string) => examples[key] ?? match);
}