import { useState } from 'react';
import { Search, CircleHelp, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/custom/Input';
import { EmptyState } from '@/components/ui/custom/EmptyState';
const questions = [
 ['Como criar um agendamento?', 'Abra a Agenda, escolha um horário e preencha contato, profissional e duração. Confirme em Salvar.'],
 ['Como reagendar ou cancelar?', 'Abra o agendamento na Agenda. Escolha editar para alterar o horário ou cancelar para mudar sua situação.'],
 ['As mensagens são enviadas automaticamente?', 'Não. O envio é manual. Em Ajustes > Comunicação, você pode preparar os modelos de confirmação, lembrete e boas-vindas.'],
 ['Como interpretar respostas SIM e NÃO?', 'Em Ajustes > Comunicação, ative a opção de interpretar respostas SIM/NÃO. A configuração é demonstrativa e não conecta um canal real.'],
 ['Onde configurar o robô?', 'Abra Atendente IA para consultar a configuração, a base de conhecimento e o simulador de conversas.'],
 ['Como acompanhar receitas e despesas?', 'No Financeiro, consulte lançamentos, fluxo de caixa e fechamento. Os Indicadores apresentam um resumo dos resultados.'],
 ['Como anonimizar um contato?', 'Em Ajustes > Privacidade, escolha Anonimizar contato, selecione o cadastro e marque a confirmação de que não dá para desfazer.'],
 ['A limpeza de dados é automática?', 'Não. Defina os dias de retenção em Ajustes > Privacidade e use Executar limpeza por retenção. Na demonstração, a limpeza é simulada.'],
];
export function Help() {
 const [search, setSearch] = useState(''); const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
 const visible = questions.filter(item => normalize(item.join(' ')).includes(normalize(search)));
 return <main className="page help-page"><div className="page-heading"><div><div className="heading-eyebrow">Estamos por aqui</div><h1>Central de ajuda</h1><p>Respostas para o dia a dia do seu negócio</p></div><CircleHelp size={25} /></div><div className="search-input help-search"><Search size={17} /><Input aria-label="Buscar na ajuda" placeholder="Buscar uma dúvida..." value={search} onChange={event => setSearch(event.target.value)} /></div><div className="help-questions">{visible.map(([question, answer]) => <details key={question}><summary><span>{question}</span><ChevronDown size={17} /></summary><p>{answer}</p></details>)}</div>{visible.length === 0 && <EmptyState title="Nenhuma pergunta encontrada" description="Tente buscar por agenda, mensagens, robô, financeiro ou privacidade." />}</main>;
}