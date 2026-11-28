import { Activity } from 'lucide-react';
import type { Company, Plan } from '@/mocks/plataforma';
import { Badge } from '@/components/ui/custom/Badge';
import { Table } from '@/components/ui/custom/Table';
import { usageTone } from './model';
export function Monitoring({ companies, plans }: { companies: Company[]; plans: Plan[] }) {
 return <section><div className="section-heading"><div><h2>Monitoramento de IA</h2><p>Consumo mensal por empresa</p></div><Activity size={22} /></div><Table headers={['Empresa', 'Plano', 'Uso de IA', 'Limite mensal', 'Consumo']}>{companies.map(company => {
  const limit = plans.find(plan => plan.name === company.plan)?.aiLimit ?? 0; const percent = limit > 0 ? company.ai / limit * 100 : company.ai > 0 ? 100 : 0; const tone = usageTone(company.ai, limit);
  return <tr key={company.id}><td><strong>{company.name}</strong></td><td>{company.plan}</td><td>{company.ai.toLocaleString('pt-BR')}</td><td>{limit.toLocaleString('pt-BR')}</td><td><div className={`usage-meter usage-${tone}`}><progress value={company.ai} max={limit || 1} aria-label={`Uso de IA de ${company.name}`} /><Badge tone={tone}>{Math.round(percent)}%</Badge></div></td></tr>;
 })}</Table></section>;
}