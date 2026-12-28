import React, { useMemo, useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { ADDONS, ADDON_TABS, PORTIONS, fmtINR } from '../data/menu';
import { AddonTab, DishItem, PortionOption } from '../types';
import { DishStage3D } from './DishStage3D';

interface CustomizerModalProps {
  dish: DishItem;
  plateStyle: 'leaf' | 'brass';
  onPlateStyleChange: (style: 'leaf' | 'brass') => void;
  onClose: () => void;
  onAdd: (payload: {
    dish: DishItem;
    portion: PortionOption;
    addonNames: string[];
    unitPrice: number;
    qty: number;
  }) => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  dish,
  plateStyle,
  onPlateStyleChange,
  onClose,
  onAdd,
}) => {
  const [portion, setPortion] = useState<PortionOption>(PORTIONS[0]);
  const [activeTab, setActiveTab] = useState<AddonTab>('sides');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [qty, setQty] = useState<number>(1);

  const selectedAddons = useMemo(
    () => ADDONS.filter((a) => selectedIds.includes(a.id)),
    [selectedIds]
  );

  const visibleAddons = useMemo(
    () => ADDONS.filter((a) => a.tab === activeTab),
    [activeTab]
  );

  const unitPrice = useMemo(() => {
    const base = Math.round(dish.price * portion.mult);
    const extras = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    return base + extras;
  }, [dish.price, portion.mult, selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Customize ${dish.name}`}>
      <div className="modal-card">
        <div className="modal-stage-pane">
          <div className="stage-top-bar">
            <div>
              <div className="stage-label">Live 3D Plate Preview</div>
              <div className="stage-sub">
                {portion.label} • {selectedAddons.length} add-on{selectedAddons.length === 1 ? '' : 's'}
              </div>
            </div>
            <div className="platter-toggle" role="group" aria-label="Serving style">
              <button
                type="button"
                className={plateStyle === 'leaf' ? 'active' : ''}
                onClick={() => onPlateStyleChange('leaf')}
              >
                Banana Leaf
              </button>
              <button
                type="button"
                className={plateStyle === 'brass' ? 'active' : ''}
                onClick={() => onPlateStyleChange('brass')}
              >
                Brass Thali
              </button>
            </div>
          </div>

          <DishStage3D
            dish={dish}
            portionScale={portion.scale}
            selectedAddons={selectedAddons}
            autoRotate={false}
            plateStyle={plateStyle}
          />
        </div>

        <div className="modal-form-pane">
          <div className="modal-header">
            <div>
              <div className="hero-eyebrow" style={{ marginBottom: 6 }}>
                <span className="veg-mark" aria-hidden="true" />
                Pure Veg • {dish.sub}
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em' }}>
                {dish.name}
              </h2>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>{dish.desc}</p>
            </div>
            <button type="button" className="close-circle" onClick={onClose} aria-label="Close customizer">
              <X size={18} />
            </button>
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, marginBottom: 8 }}>Select Portion</div>
            <div className="portion-grid">
              {PORTIONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`portion-btn ${portion.id === p.id ? 'active' : ''}`}
                  onClick={() => setPortion(p)}
                >
                  <strong>{p.label}</strong>
                  <span>
                    {p.sub} • {fmtINR(Math.round(dish.price * p.mult))}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, marginBottom: 8 }}>
              Pair Add-ons (pops onto your 3D plate)
            </div>
            <div className="addon-tabs" role="tablist">
              {ADDON_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={activeTab === tab.id ? 'active' : ''}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="addon-list" style={{ marginTop: 10 }}>
              {visibleAddons.map((addon) => {
                const selected = selectedIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    className={`addon-chip ${selected ? 'selected' : ''}`}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <img src={addon.img} alt={addon.name} />
                    <div>
                      <strong>{addon.name}</strong>
                      <span>+{fmtINR(addon.price)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="qty-row">
            <div className="stepper">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                −
              </button>
              <strong style={{ minWidth: 18, textAlign: 'center' }}>{qty}</strong>
              <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() =>
                onAdd({
                  dish,
                  portion,
                  addonNames: selectedAddons.map((a) => a.name),
                  unitPrice,
                  qty,
                })
              }
            >
              <ShoppingBag size={17} />
              Add • {fmtINR(unitPrice * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
