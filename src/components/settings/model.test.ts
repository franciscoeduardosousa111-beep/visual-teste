import { describe, expect, it } from 'vitest';
import { catalogTitle, saveListItem, messagePreview } from './model';
import { initialLists, initialTeam } from '@/mocks/ajustes';
describe('Settings rules', () => {
 it('names restaurant catalog Cardápio', () => { expect(catalogTitle('restaurante')).toBe('Cardápio'); });
 it('names bakery catalog Cardápio', () => { expect(catalogTitle('padaria')).toBe('Cardápio'); });
 it('names store catalog Produtos', () => { expect(catalogTitle('loja')).toBe('Produtos'); });
 it('names other catalogs Serviços', () => { expect(catalogTitle('odontologia')).toBe('Serviços'); expect(catalogTitle('servicos')).toBe('Serviços'); });
 it('starts with five team members', () => { expect(initialTeam).toHaveLength(5); });
 it('starts with the three specified accounts', () => { expect(initialLists['Contas']?.map(item => item.name)).toEqual(['Caixa da loja', 'Conta corrente', 'Carteira digital']); });
 it('sets only one list default when saving a new default', () => { expect(saveListItem([{ id: 1, name: 'Particular', default: true }], { id: 2, name: 'Convênio', default: true }).filter(item => item.default).map(item => item.id)).toEqual([2]); });
 it('supports all four specified communication variables', () => { expect(messagePreview('{nome} | {profissional} | {data} | {hora}', 'Helena')).toBe('Mariana | Helena | 30/11/2026 | 09:00'); });
});