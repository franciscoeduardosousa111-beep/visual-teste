import { catalogServices, priceTables } from './clientsData';
export type ListItem = { id: number; name: string; text?: string; value?: number; cost?: number; insurerPaid?: boolean; default?: boolean };
export type Member = { id: number; name: string; email: string; role: string; status: string };
export const initialCompany = { name: 'Clínica Horizonte', document: '12.345.678/0001-90', communicationName: 'Clínica Horizonte', responsible: 'Francisco Sousa', start: '08:00', end: '18:00', timezone: 'America/Sao_Paulo', logo: false };
export const teamLimit = 10;
export const initialTeam: Member[] = [
 { id: 1, name: 'Francisco Sousa', email: 'francisco@horizonte.exemplo', role: 'Administrador', status: 'Ativo' },
 { id: 2, name: 'Helena Costa', email: 'helena@horizonte.exemplo', role: 'Administrador', status: 'Ativo' },
 { id: 3, name: 'Ricardo Mendes', email: 'ricardo@horizonte.exemplo', role: 'Atendente', status: 'Ativo' },
 { id: 4, name: 'Sofia Almeida', email: 'sofia@horizonte.exemplo', role: 'Atendente', status: 'Ativo' },
 { id: 5, name: 'Camila Rodrigues', email: 'camila@horizonte.exemplo', role: 'Visualizador', status: 'Inativo' },
];
export const initialLists: Record<string, ListItem[]> = {
 'Tabelas de preço': priceTables.map((name, i) => ({ id: i + 1, name, default: i === 0, insurerPaid: i === 1 })),
 'Catálogo': catalogServices.map((service, i) => ({ id: i + 1, ...service })),
 'Questionários': [{ id: 1, name: 'Ficha inicial padrão', text: 'Qual o motivo do atendimento?\nPossui alergias?\nFaz uso de medicamentos?', default: true }, { id: 2, name: 'Acompanhamento de retorno', text: 'Como foi sua evolução desde o último atendimento?', default: false }],
 'Contratos': [{ id: 1, name: 'Prestação de serviços', text: 'As partes concordam com os serviços, valores e condições apresentados no orçamento aprovado.', default: true }, { id: 2, name: 'Termo de consentimento', text: 'Declaro que recebi as informações e autorizo o atendimento descrito.', default: false }],
 'Categorias': [{ id: 1, name: 'Atendimentos' }, { id: 2, name: 'Materiais' }, { id: 3, name: 'Despesas administrativas' }],
 'Contas': [{ id: 1, name: 'Caixa da loja' }, { id: 2, name: 'Conta corrente' }, { id: 3, name: 'Carteira digital' }],
};
export const initialTemplates: Record<string, string> = {
 'Confirmação': 'Olá, {nome}! Seu atendimento com {profissional} está confirmado para {data}, às {hora}. Responda SIM para confirmar ou NÃO se não puder comparecer.',
 'Lembrete': 'Olá, {nome}! Lembramos do seu atendimento com {profissional} em {data}, às {hora}. Esperamos você!',
 'Boas-vindas': 'Olá, {nome}! Seja bem-vindo(a). {profissional} aguarda você em {data}, às {hora}. Conte conosco!',
};
export const initialConsent = 'Autorizo o uso dos meus dados para atendimento e comunicação, conforme a política de privacidade. Posso solicitar acesso, correção ou anonimização dos meus dados.';