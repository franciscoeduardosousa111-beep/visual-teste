import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { RegionMap } from './RegionMap';
import { dentalRows } from '@/lib/nexo-rules';
afterEach(cleanup);
function DentalForm({ submit }: { submit: () => void }) { const [selected, setSelected] = useState<string[]>([]); return <form onSubmit={event => { event.preventDefault(); submit(); }}><RegionMap variant="dental" selected={selected} onToggle={region => setSelected(current => current.includes(region) ? current.filter(item => item !== region) : [...current, region])} /></form>; }
describe('Dental selection', () => {
 it('preserves permanent and deciduous FDI numbering', () => { expect(dentalRows(false).flat()).toHaveLength(32); expect(dentalRows(true).flat()).toHaveLength(20); expect(dentalRows(false)[0]?.[0]).toBe(18); expect(dentalRows(true)[1]?.[0]).toBe(85); });
 it('selects and removes a tooth surface without submitting the quotation form', () => { const submit = vi.fn(); render(<DentalForm submit={submit} />); fireEvent.click(screen.getByRole('button', { name: /^Dente 13$/ })); fireEvent.click(screen.getByRole('checkbox', { name: 'M Mesial' })); expect(screen.getByRole('checkbox', { name: 'M Mesial' })).toBeChecked(); fireEvent.click(screen.getByRole('button', { name: 'Remover 13 (M)' })); expect(screen.getByRole('checkbox', { name: 'M Mesial' })).not.toBeChecked(); expect(submit).not.toHaveBeenCalled(); });
 it('switches to deciduous teeth without submitting a form', () => { const submit = vi.fn(); render(<DentalForm submit={submit} />); fireEvent.click(screen.getByRole('button', { name: 'Decíduos' })); expect(screen.getAllByRole('button', { name: /^Dente \d+$/ })).toHaveLength(20); expect(submit).not.toHaveBeenCalled(); });
});