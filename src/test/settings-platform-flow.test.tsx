import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { VerticalProvider, useProfile, useVertical } from '@/hooks/useVertical';
import { CustomersProvider } from '@/components/customers/CustomersProvider';
import { Settings } from '@/components/settings/Settings';
import { Platform } from '@/components/platform/Platform';
afterEach(cleanup);
function ProfileControls() {
 const { setRole } = useProfile(); const { key } = useVertical();
 return <><button onClick={() => setRole('superadmin')}>Perfil superadmin</button><button onClick={() => setRole('admin')}>Perfil administrador</button><output aria-label="Vertical atual">{key}</output></>;
}
function renderSettings() { return render(<VerticalProvider><CustomersProvider><ProfileControls /><Settings /></CustomersProvider></VerticalProvider>); }
describe('Settings and platform demonstration flows', () => {
 it('creates an account through its modal and reads it back after changing tabs', () => {
  renderSettings(); fireEvent.click(screen.getByRole('button', { name: 'Contas' })); fireEvent.click(screen.getByRole('button', { name: 'Novo' }));
  const dialog = screen.getByRole('dialog'); fireEvent.change(within(dialog).getByLabelText('Nome'), { target: { value: 'Conta de reservas' } }); fireEvent.click(within(dialog).getByRole('button', { name: 'Salvar' }));
  fireEvent.click(screen.getByRole('button', { name: 'Empresa' })); fireEvent.click(screen.getByRole('button', { name: 'Contas' }));
  expect(screen.getByRole('cell', { name: 'Conta de reservas' })).toBeInTheDocument();
 });
 it('changes the shared vertical immediately from Company settings', () => {
  renderSettings(); fireEvent.change(screen.getByLabelText('Vertical'), { target: { value: 'loja' } }); expect(screen.getByLabelText('Vertical atual')).toHaveTextContent('loja');
 });
 it('opens a company space through the form and hides platform data when returning to administrator', () => {
  render(<VerticalProvider><ProfileControls /><Platform /></VerticalProvider>);
  expect(screen.queryByRole('button', { name: 'Nova empresa' })).toBeNull(); fireEvent.click(screen.getByRole('button', { name: 'Perfil superadmin' })); fireEvent.click(screen.getByRole('button', { name: 'Nova empresa' }));
  const dialog = screen.getByRole('dialog'); fireEvent.change(within(dialog).getByLabelText('Nome'), { target: { value: 'Empresa de validação' } }); fireEvent.change(within(dialog).getByLabelText('Documento'), { target: { value: '11.222.333/0001-44' } }); fireEvent.change(within(dialog).getByLabelText('Responsável'), { target: { value: 'Mariana Sousa' } }); fireEvent.change(within(dialog).getByLabelText('Vertical'), { target: { value: 'restaurante' } }); fireEvent.click(within(dialog).getByRole('button', { name: 'Abrir espaço' }));
  expect(screen.getByRole('cell', { name: 'Empresa de validação' })).toBeInTheDocument(); fireEvent.click(screen.getByRole('button', { name: 'Perfil administrador' })); expect(screen.queryByRole('cell', { name: 'Empresa de validação' })).toBeNull();
 });
});