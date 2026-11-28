import { useState } from 'react';
import { Pencil, Users, Sparkles, Save, Check } from 'lucide-react';
import type { Plan } from '@/mocks/plataforma';
import { money } from '@/config/verticals';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { Input } from '@/components/ui/custom/Input';
import { Modal } from '@/components/ui/custom/Modal';
export function CommercialPlans({ plans, onChange }: { plans: Plan[]; onChange: (plans: Plan[]) => void }) {
 const [editing, setEditing] = useState<Plan | null>(null);
 return <section><div className="section-heading"><div><h2>Planos comerciais</h2><p>Preços e limites da plataforma</p></div></div><div className="commercial-plans">{plans.map(plan => <article key={plan.name} className={`commercial-plan ${plan.name === 'Profissional' ? 'featured' : ''}`}><header><h3>{plan.name}</h3>{plan.name === 'Profissional' && <Badge tone="success">Mais escolhido</Badge>}</header><div className="commercial-price">{money(plan.price)}<small>/ mês</small></div><div className="plan-feature"><Users size={17} /><span>{plan.users} usuários</span></div><div className="plan-feature"><Sparkles size={17} /><span>{plan.aiLimit.toLocaleString('pt-BR')} usos de IA / mês</span></div><div className="plan-feature"><Check size={17} /><span>Agenda e gestão integradas</span></div><Button onClick={() => setEditing({ ...plan })}><Pencil size={15} />Editar plano</Button></article>)}</div>
 {editing && <Modal title={`Editar plano ${editing.name}`} onClose={() => setEditing(null)}><form onSubmit={event => { event.preventDefault(); onChange(plans.map(plan => plan.name === editing.name ? editing : plan)); setEditing(null); }}><div className="form-grid"><label className="full">Preço mensal (R$)<Input required type="number" min="0" step="0.01" value={editing.price} onChange={event => setEditing({ ...editing, price: Number(event.target.value) })} /></label><label>Usuários<Input required type="number" min="1" step="1" value={editing.users} onChange={event => setEditing({ ...editing, users: Number(event.target.value) })} /></label><label>Limite de IA por mês<Input required type="number" min="1" step="1" value={editing.aiLimit} onChange={event => setEditing({ ...editing, aiLimit: Number(event.target.value) })} /></label></div><div className="form-actions"><Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancelar</Button><Button type="submit" variant="primary"><Save size={15} />Salvar plano</Button></div></form></Modal>}
 </section>;
}