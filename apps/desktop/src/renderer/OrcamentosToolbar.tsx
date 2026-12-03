// Desenvolvimento: Jhonatan Cieslak | jhonatan.cieslak94@gmail.com | +351 935 834 214
import {
  PenTool, LayoutGrid, FolderSearch, DollarSign, Percent, Clock, type LucideIcon,
} from 'lucide-react';
import iconLimpar from './assets/icons/orc-limpar.png';
import iconImportarDxf from './assets/icons/orc-importar-dxf.png';
import iconItemLaser from './assets/icons/orc-item-laser.png';
import iconMateriaPrima from './assets/icons/orc-materia-prima.png';
import iconProcesso from './assets/icons/orc-processo.png';
import iconAgrupar from './assets/icons/orc-agrupar.png';
import iconFiltros from './assets/icons/orc-filtros.png';
import iconSelecionarCliente from './assets/icons/orc-selecionar-cliente.png';

export type OrcamentoAction =
  | 'limpar' | 'importarDxf' | 'itemLaser' | 'materiaPrima' | 'processo'
  | 'desenharPeca' | 'agrupar' | 'nesting' | 'bancoDados' | 'filtros' | 'selecionarCliente';

type ToolIcon = LucideIcon | string;

const GRUPO_ARQUIVO: { id: OrcamentoAction; label: string; icon: ToolIcon }[] = [
  { id: 'limpar', label: 'Limpar Dados', icon: iconLimpar },
  { id: 'importarDxf', label: 'Importar DXF', icon: iconImportarDxf },
];

const GRUPO_ITENS: { id: OrcamentoAction; label: string; icon: ToolIcon }[] = [
  { id: 'itemLaser', label: 'Item Laser', icon: iconItemLaser },
  { id: 'materiaPrima', label: 'Matéria-Prima', icon: iconMateriaPrima },
  { id: 'processo', label: 'Processo', icon: iconProcesso },
  { id: 'desenharPeca', label: 'Desenhar Peça', icon: PenTool },
  { id: 'agrupar', label: 'Agrupar', icon: iconAgrupar },
  { id: 'nesting', label: 'Nesting', icon: LayoutGrid },
];

const GRUPO_CLIENTES: { id: OrcamentoAction; label: string; icon: ToolIcon }[] = [
  { id: 'filtros', label: 'Filtros', icon: iconFiltros },
  { id: 'selecionarCliente', label: 'Selecionar Cliente', icon: iconSelecionarCliente },
];

function isLucideIcon(icon: ToolIcon): icon is LucideIcon {
  return typeof icon !== 'string';
}

function ToolButton({ label, icon, onClick }: { label: string; icon: ToolIcon; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
        padding: '6px 10px', minWidth: 64, border: '1px solid transparent', borderRadius: 6,
        background: 'transparent', cursor: 'pointer', color: '#374151',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#FEF08A'; e.currentTarget.style.borderColor = '#EAB308'; e.currentTarget.style.color = '#1E40AF'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = '#374151'; }}
    >
      {isLucideIcon(icon)
        ? <icon size={20} strokeWidth={1.75} />
        : <img src={icon} alt="" width={20} height={20} />}
      <span style={{ fontSize: 10.5, fontWeight: 500, whiteSpace: 'nowrap' }}>{label}</span>
    </button>
  );
}

function ToolGroup({
  caption, buttons, onAction,
}: {
  caption: string;
  buttons: { id: OrcamentoAction; label: string; icon: ToolIcon }[];
  onAction: (a: OrcamentoAction) => void;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {buttons.map((b) => (
          <ToolButton key={b.id} label={b.label} icon={b.icon} onClick={() => onAction(b.id)} />
        ))}
      </div>
      <span style={{ fontSize: 9.5, color: '#9CA3AF', marginTop: 2, letterSpacing: 0.4 }}>{caption}</span>
    </div>
  );
}

function Divider() {
  return <div style={{ width: 1, alignSelf: 'stretch', background: '#D1D5DB', margin: '2px 6px' }} />;
}

function RateField({ label }: { label: string }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', fontSize: 10, color: '#6B7280', gap: 1 }}>
      {label}
      <input type="text" defaultValue="Padrão" style={{ width: 62, fontSize: 10.5, padding: '2px 4px' }} />
    </label>
  );
}

export default function OrcamentosToolbar({
  onAction,
}: {
  onAction: (action: OrcamentoAction) => void;
}) {
  return (
    <div
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 0, padding: '6px 10px', borderBottom: '1px solid #E5E7EB',
        background: '#F3F4F6', flexShrink: 0, overflowX: 'auto',
      }}
    >
      <ToolGroup caption="ARQUIVO" buttons={GRUPO_ARQUIVO} onAction={onAction} />
      <Divider />
      <ToolGroup caption="ITENS" buttons={GRUPO_ITENS} onAction={onAction} />
      <Divider />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ToolButton label="Banco de Dados" icon={FolderSearch} onClick={() => onAction('bancoDados')} />
        <span style={{ fontSize: 9.5, color: '#9CA3AF', marginTop: 2, letterSpacing: 0.4 }}>DADOS</span>
      </div>
      <Divider />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 10, padding: '4px 8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'center' }}>
            <DollarSign size={13} color="#6B7280" />
            <Percent size={13} color="#6B7280" />
            <Clock size={13} color="#6B7280" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <RateField label="Hora Máquina" />
              <RateField label="Taxa Mín." />
              <RateField label="Preço" />
              <RateField label="Custo Setup" />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <RateField label="Tempo" />
              <RateField label="Setup R$" />
              <RateField label="Setup" />
              <RateField label="Ratio Nesting" />
            </div>
          </div>
        </div>
        <span style={{ fontSize: 9.5, color: '#9CA3AF', marginTop: 2, letterSpacing: 0.4 }}>CUSTOS / TAXAS</span>
      </div>
      <Divider />
      <ToolGroup caption="CLIENTES" buttons={GRUPO_CLIENTES} onAction={onAction} />
    </div>
  );
}
