import { useState } from 'react';
import { Settings2 } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import { initialLists } from '@/mocks/ajustes';
import { Tabs } from '@/components/ui/custom/Tabs';
import { EditableList } from './EditableList';
import { CompanySettings } from './CompanySettings';
import { TeamSettings } from './TeamSettings';
import { CommunicationSettings } from './CommunicationSettings';
import { PrivacySettings } from './PrivacySettings';
import { catalogTitle } from './model';
const tabs = ['Empresa', 'Equipe', 'Tabelas de preço', 'Catálogo', 'Questionários', 'Contratos', 'Categorias', 'Contas', 'Comunicação', 'Privacidade'];
export function Settings() {
 const [tab, setTab] = useState('Empresa'); const [lists, setLists] = useState(initialLists); const { key } = useVertical();
 return <main className="page settings-page"><div className="page-heading"><div><div className="heading-eyebrow">Seu negócio, do seu jeito</div><h1>Ajustes</h1><p>Empresa, equipe e preferências</p></div><Settings2 size={25} /></div><Tabs items={tabs} value={tab} onChange={setTab} /><div hidden={tab !== 'Empresa'}><CompanySettings /></div><div hidden={tab !== 'Equipe'}><TeamSettings /></div>{Object.entries(lists).map(([name, items]) => <div key={name} hidden={tab !== name}><EditableList title={name === 'Catálogo' ? catalogTitle(key) : name} items={items} onChange={next => setLists(current => ({ ...current, [name]: next }))} fields={name === 'Catálogo' ? ['value', 'cost'] : name === 'Tabelas de preço' ? ['insurerPaid'] : name === 'Questionários' || name === 'Contratos' ? ['text'] : []} duplicate={name === 'Questionários' || name === 'Contratos'} defaults={['Tabelas de preço', 'Questionários', 'Contratos'].includes(name)} /></div>)}<div hidden={tab !== 'Comunicação'}><CommunicationSettings /></div><div hidden={tab !== 'Privacidade'}><PrivacySettings /></div></main>;
}