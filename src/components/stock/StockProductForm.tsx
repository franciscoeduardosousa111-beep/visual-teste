import { useState } from 'react';
import { Save } from 'lucide-react';
import { stockCategories, type StockProduct } from '@/mocks/estoque';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Modal } from '@/components/ui/custom/Modal';
export function StockProductForm({ product, onClose, onSave }: { product: StockProduct; onClose: () => void; onSave: (product: StockProduct) => void }) {
 const [draft, setDraft] = useState(product);
 return <Modal title="Editar produto" onClose={onClose}><form onSubmit={event => { event.preventDefault(); onSave({ ...draft, name: draft.name.trim() }); }}><div className="form-grid"><label className="full">Nome do produto<Input required autoFocus value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label><label>Categoria<Select value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value })}>{stockCategories.map(item => <option key={item}>{item}</option>)}</Select></label><label>Estoque mínimo<Input required type="number" min="0" step="1" value={draft.minimum} onChange={event => setDraft({ ...draft, minimum: Number(event.target.value) })} /></label><label>Custo unitário (R$)<Input required type="number" min="0" step="0.01" value={draft.cost} onChange={event => setDraft({ ...draft, cost: Number(event.target.value) })} /></label><label>Unidade<Select value={draft.unit} onChange={event => setDraft({ ...draft, unit: event.target.value })}>{['unidade', 'caixa', 'frasco', 'pacote', 'kit'].map(item => <option key={item}>{item}</option>)}</Select></label></div><div className="form-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary" disabled={!draft.name.trim()}><Save size={15} />Salvar produto</Button></div></form></Modal>;
}