import type { VerticalKey } from '@/config/verticals';
export type Company = { id: number; name: string; vertical: VerticalKey; plan: string; users: number; status: string; document: string; responsible: string; ai: number };
export type Plan = { name: string; price: number; users: number; aiLimit: number };
export const initialPlans: Plan[] = [{ name: 'Essencial', price: 149, users: 3, aiLimit: 1000 }, { name: 'Profissional', price: 299, users: 10, aiLimit: 5000 }, { name: 'Avançado', price: 599, users: 25, aiLimit: 15000 }];
export const initialCompanies: Company[] = [
 { id: 1, name: 'Clínica Horizonte', vertical: 'odontologia', plan: 'Profissional', users: 5, status: 'Ativa', document: '12.345.678/0001-90', responsible: 'Francisco Sousa', ai: 3250 },
 { id: 2, name: 'Viva Medicina', vertical: 'medicina', plan: 'Avançado', users: 18, status: 'Ativa', document: '23.456.789/0001-01', responsible: 'Ana Ribeiro', ai: 12450 },
 { id: 3, name: 'Pet Cuidado', vertical: 'veterinaria', plan: 'Essencial', users: 3, status: 'Ativa', document: '34.567.890/0001-12', responsible: 'Carlos Lima', ai: 970 },
 { id: 4, name: 'Mesa & Sabor', vertical: 'restaurante', plan: 'Profissional', users: 7, status: 'Em avaliação', document: '45.678.901/0001-23', responsible: 'Marina Alves', ai: 1800 },
 { id: 5, name: 'Padaria Aurora', vertical: 'padaria', plan: 'Essencial', users: 2, status: 'Ativa', document: '56.789.012/0001-34', responsible: 'João Santos', ai: 420 },
 { id: 6, name: 'Loja Estação', vertical: 'loja', plan: 'Profissional', users: 6, status: 'Suspensa', document: '67.890.123/0001-45', responsible: 'Paula Costa', ai: 4100 },
];
export const payments = [
 { id: 'FAT-1041', company: 'Clínica Horizonte', date: '28/11/2026', amount: 299, status: 'Pago' },
 { id: 'FAT-1042', company: 'Viva Medicina', date: '28/11/2026', amount: 599, status: 'Pago' },
 { id: 'FAT-1043', company: 'Pet Cuidado', date: '29/11/2026', amount: 149, status: 'Pendente' },
 { id: 'FAT-1044', company: 'Padaria Aurora', date: '30/11/2026', amount: 149, status: 'Pendente' },
 { id: 'FAT-1045', company: 'Loja Estação', date: '20/11/2026', amount: 299, status: 'Atrasado' },
];
export const tickets = [
 { id: '#2041', company: 'Clínica Horizonte', subject: 'Ajuste no cadastro da equipe', status: 'Em atendimento', priority: 'Normal' },
 { id: '#2042', company: 'Viva Medicina', subject: 'Revisão do plano comercial', status: 'Aberto', priority: 'Alta' },
 { id: '#2043', company: 'Pet Cuidado', subject: 'Dúvida sobre questionários', status: 'Resolvido', priority: 'Baixa' },
 { id: '#2044', company: 'Mesa & Sabor', subject: 'Organização das reservas', status: 'Aberto', priority: 'Normal' },
 { id: '#2045', company: 'Loja Estação', subject: 'Regularização do pagamento', status: 'Em atendimento', priority: 'Alta' },
];