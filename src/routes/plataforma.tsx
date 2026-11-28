import { createFileRoute } from '@tanstack/react-router';
import { Platform } from '@/components/platform/Platform';
export const Route = createFileRoute('/plataforma')({
 head: () => ({ meta: [{ title: 'Plataforma | Nexo Business' }, { name: 'description', content: 'Área de plataforma do perfil de demonstração Nexo Business.' }, { property: 'og:title', content: 'Plataforma | Nexo Business' }, { property: 'og:description', content: 'Área de plataforma do perfil de demonstração Nexo Business.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Platform,
});