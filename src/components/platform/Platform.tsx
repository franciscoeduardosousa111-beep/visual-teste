import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useProfile } from '@/hooks/useVertical';
import { money } from '@/config/verticals';
import { initialCompanies, initialPlans, payments, tickets } from '@/mocks/plataforma';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Badge } from '@/components/ui/custom/Badge';
import { Table } from '@/components/ui/custom/Table';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { Companies } from './Companies';
import { CommercialPlans } from './CommercialPlans';
import { Monitoring } from './Monitoring';
import { canAccessPlatform } from './model';
export function Platform() {
 const { role } = useProfile(); const [tab, setTab] = useState('Empresas'); const [companies, setCompanies] = useState(initialCompanies); const [plans, setPlans] = useState(initialPlans);
 if (!canAccessPlatform(role)) return <main className="page platform-page"><div className="page-heading"><h1>Plataforma</h1><ShieldCheck size={25} /></div><EmptyState title="Acesso restrito ao superadmin" description="Disponível somente para o perfil Superadmin da demonstração." /></main>;
 return <main className="page platform-page"><div className="page-heading"><div><div className="heading-eyebrow">Gestão da plataforma</div><h1>Plataforma</h1><p>Empresas, planos e operação</p></div><Badge tone="success"><ShieldCheck size={13} />Superadmin · Demonstração</Badge></div><Tabs items={['Empresas', 'Planos comerciais', 'Pagamentos', 'Suporte', 'Monitoramento']} value={tab} onChange={setTab} /><div hidden={tab !== 'Empresas'}><Companies companies={companies} plans={plans} onAdd={company => setCompanies(current => [...current, company])} /></div><div hidden={tab !== 'Planos comerciais'}><CommercialPlans plans={plans} onChange={setPlans} /></div><div hidden={tab !== 'Pagamentos'}><section><div className="section-heading"><div><h2>Pagamentos</h2><p>5 faturas</p></div></div><Table headers={['Fatura', 'Empresa', 'Vencimento', 'Valor', 'Situação']}>{payments.map(payment => <tr key={payment.id}><td>{payment.id}</td><td><strong>{payment.company}</strong></td><td>{payment.date}</td><td>{money(payment.amount)}</td><td><Badge tone={payment.status === 'Pago' ? 'success' : payment.status === 'Atrasado' ? 'danger' : 'warning'}>{payment.status}</Badge></td></tr>)}</Table></section></div><div hidden={tab !== 'Suporte'}><section><div className="section-heading"><div><h2>Suporte</h2><p>5 chamados</p></div></div><Table headers={['Chamado', 'Empresa', 'Assunto', 'Situação', 'Prioridade']}>{tickets.map(ticket => <tr key={ticket.id}><td>{ticket.id}</td><td>{ticket.company}</td><td>{ticket.subject}</td><td><Badge tone={ticket.status === 'Resolvido' ? 'success' : ticket.status === 'Aberto' ? 'warning' : 'info'}>{ticket.status}</Badge></td><td><Badge tone={ticket.priority === 'Alta' ? 'danger' : ticket.priority === 'Normal' ? 'info' : 'muted'}>{ticket.priority}</Badge></td></tr>)}</Table></section></div><div hidden={tab !== 'Monitoramento'}><Monitoring companies={companies} plans={plans} /></div></main>;
}