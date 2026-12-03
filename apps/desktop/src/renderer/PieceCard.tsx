// Desenvolvimento: Jhonatan Cieslak | jhonatan.cieslak94@gmail.com | +351 935 834 214
import { useState } from 'react';
import { Pencil, Eye, EyeOff, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import type { NestingPieceInput } from '../shared/nesting';

function PieceThumb({ w, h }: { w: number; h: number }) {
  const boxSize = 56;
  const maxDim = Math.max(w, h, 1);
  const scale = (boxSize - 16) / maxDim;
  const rw = Math.max(w * scale, 6);
  const rh = Math.max(h * scale, 6);
  const x = (boxSize - rw) / 2;
  const y = (boxSize - rh) / 2;

  return (
    <svg width={boxSize} height={boxSize} style={{ flexShrink: 0 }}>
      <rect width={boxSize} height={boxSize} fill="#F9FAFB" stroke="#E5E7EB" strokeDasharray="3 3" rx={4} />
      <rect x={x} y={y} width={rw} height={rh} fill="#EFF6FF" stroke="#60A5FA" strokeWidth={1.2} />
    </svg>
  );
}

export default function PieceCard({
  piece, index, onUpdate, onRemove,
}: {
  piece: NestingPieceInput;
  index: number;
  onUpdate: (patch: Partial<Omit<NestingPieceInput, 'id'>>) => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const [renaming, setRenaming] = useState(false);
  const [nameDraft, setNameDraft] = useState(piece.label);

  const perimetro = 2 * (piece.w + piece.h);

  return (
    <div style={{ border: '1px solid #E5E7EB', borderRadius: 6, background: '#FFFFFF', marginBottom: 6 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px' }}>
        <PieceThumb w={piece.w} h={piece.h} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 140 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#374151' }}>ITEM {index + 1}</span>
            <span style={{
              fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 3,
              background: piece.origem === 'dxf' ? '#DBEAFE' : '#FEF9C3',
              color: piece.origem === 'dxf' ? '#1E40AF' : '#854D0E',
            }}>
              {piece.origem === 'dxf' ? 'DXF' : 'MANUAL'}
            </span>
          </div>
          {renaming ? (
            <input
              value={nameDraft}
              autoFocus
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={() => { onUpdate({ label: nameDraft.trim() || piece.label }); setRenaming(false); }}
              onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
              style={{ fontSize: 12.5, padding: '2px 4px' }}
            />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12.5, color: '#111827' }}>{piece.label}</span>
              <Pencil size={11} color="#9CA3AF" style={{ cursor: 'pointer' }} onClick={() => setRenaming(true)} />
            </div>
          )}
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 10, color: '#6B7280', gap: 1 }}>
          Quantidade
          <input
            type="number" min={1} value={piece.qty}
            onChange={(e) => onUpdate({ qty: Math.max(1, Number(e.target.value) || 1) })}
            style={{ width: 56, fontSize: 11.5, padding: '3px 5px' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 10, color: '#6B7280', gap: 1 }}>
          Espessura (mm)
          <input
            type="number" min={0} step={0.1} value={piece.espessura ?? ''}
            placeholder="Ex: 3"
            onChange={(e) => onUpdate({ espessura: e.target.value === '' ? undefined : Number(e.target.value) })}
            style={{ width: 70, fontSize: 11.5, padding: '3px 5px' }}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', fontSize: 10, color: '#6B7280', gap: 1 }}>
          Data de Entrega
          <input
            type="date" value={piece.dataEntrega ?? ''}
            onChange={(e) => onUpdate({ dataEntrega: e.target.value || undefined })}
            style={{ fontSize: 11.5, padding: '3px 5px' }}
          />
        </label>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          {visible
            ? <Eye size={15} color="#6B7280" style={{ cursor: 'pointer' }} title="Ocultar" onClick={() => setVisible(false)} />
            : <EyeOff size={15} color="#9CA3AF" style={{ cursor: 'pointer' }} title="Mostrar" onClick={() => setVisible(true)} />}
          <Trash2 size={15} color="#B91C1C" style={{ cursor: 'pointer' }} title="Excluir" onClick={onRemove} />
          {expanded
            ? <ChevronDown size={15} color="#6B7280" style={{ cursor: 'pointer' }} onClick={() => setExpanded(false)} />
            : <ChevronRight size={15} color="#6B7280" style={{ cursor: 'pointer' }} onClick={() => setExpanded(true)} />}
        </div>
      </div>

      {expanded && (
        <div style={{
          display: 'flex', gap: 20, padding: '8px 10px 10px 76px',
          borderTop: '1px solid #F3F4F6', background: '#FAFAFA',
        }}>
          <Field label="Largura (mm)" value={piece.w} />
          <Field label="Altura (mm)" value={piece.h} />
          <Field label="Perímetro (mm)" value={perimetro} />
          <Field label="Furos (qtd)" value={0} />
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <span style={{ fontSize: 9.5, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 0.4 }}>{label}</span>
      <span style={{ fontSize: 12.5, color: '#374151' }}>{value}</span>
    </div>
  );
}
