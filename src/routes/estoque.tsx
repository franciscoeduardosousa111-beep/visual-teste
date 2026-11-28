import { createFileRoute } from '@tanstack/react-router';
import { Stock } from '@/components/stock/Stock';
export const Route = createFileRoute('/estoque')({
 head: () => ({ meta: [{ title: 'Estoque | Nexo Business' }, { name: 'description', content: 'Produtos, materiais, entradas e histórico de retiradas do seu negócio.' }, { property: 'og:title', content: 'Estoque | Nexo Business' }, { property: 'og:description', content: 'Acompanhe saldos e movimentações de produtos e materiais.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Stock,
});