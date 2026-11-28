import { describe, expect, it } from 'vitest';
import { usageTone, canAccessPlatform } from './model';
import { initialCompanies, initialPlans, payments, tickets } from '@/mocks/plataforma';
describe('Platform rules', () => {
 it('restricts the platform to superadmin', () => { expect(canAccessPlatform('admin')).toBe(false); expect(canAccessPlatform('superadmin')).toBe(true); });
 it('warns only above 80 percent', () => { expect(usageTone(80, 100)).toBe('success'); expect(usageTone(81, 100)).toBe('warning'); });
 it('marks danger only above 95 percent', () => { expect(usageTone(95, 100)).toBe('warning'); expect(usageTone(96, 100)).toBe('danger'); });
 it('starts with six companies in six different verticals', () => { expect(initialCompanies).toHaveLength(6); expect(new Set(initialCompanies.map(company => company.vertical)).size).toBe(6); });
 it('uses the three requested commercial plans', () => { expect(initialPlans.map(plan => plan.name)).toEqual(['Essencial', 'Profissional', 'Avançado']); });
 it('starts with five payment rows', () => { expect(payments).toHaveLength(5); });
 it('starts with five support rows', () => { expect(tickets).toHaveLength(5); });
});