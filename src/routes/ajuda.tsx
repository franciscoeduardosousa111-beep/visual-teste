import { createFileRoute } from '@tanstack/react-router';
import { Help } from '@/components/help/Help';
export const Route = createFileRoute('/ajuda')({ head: () => ({ meta: [{ title: 'Central de ajuda | Nexo Business' }, { name: 'description', content: 'Ajuda para o Nexo Business.' }, { property: 'og:title', content: 'Central de ajuda | Nexo Business' }, { property: 'og:description', content: 'Ajuda para o Nexo Business.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Help />; }
