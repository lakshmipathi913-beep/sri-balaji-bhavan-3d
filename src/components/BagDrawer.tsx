import React from 'react';
import { X, Copy, MessageCircle, Trash2 } from 'lucide-react';
import { MODE_LABELS, fmtINR } from '../data/menu';
import { BagItem, CustomerInfo, ModeFees, ServiceMode } from '../types';

interface BagDrawerProps {
  open: boolean;
  bag: BagItem[];
  mode: ServiceMode;
  fees: ModeFees;
  customer: CustomerInfo;
  onClose: () => void;
  onModeChange: (mode: ServiceMode) => void;
  onCustomerChange: (info: CustomerInfo) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClearBag: () => void;
  onSendWhatsApp: () => void;
  onCopyOrder: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  bag,
  mode,
  fees,
  customer,
  onClose,
  onModeChange,
  onCustomerChange,
  onUpdateQty,
  onClearBag,
  onSendWhatsApp,
  onCopyOrder,
}) => {
  if (!open) return null;

  const subtotal = bag.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const fee = bag.length > 0 ? fees[mode] : 0;
  const grandTotal = subtotal + fee;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Order bag">
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800 }}>Your Order Bag</h2>
            <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{MODE_LABELS[mode]}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {bag.length > 0 && (
              <button
                type="button"
                className="close-circle"
                onClick={onClearBag}
                aria-label="Clear bag"
                title="Clear bag"
              >
                <Trash2 size={16} />
              </button>
            )}
            <button type="button" className="close-circle" onClick={onClose} aria-label="Close bag">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <div className="mode-switcher" style={{ maxWidth: '100%', marginBottom: 4 }}>
            {(['takeaway', 'dinein', 'delivery'] as ServiceMode[]).map((m) => (
              <button
                key={m}
                type="button"
                className={`mode-btn ${mode === m ? 'active' : ''}`}
                onClick={() => onModeChange(m)}
              >
                {m === 'takeaway' ? 'Takeaway' : m === 'dinein' ? 'Dine-In' : 'Delivery'}
              </button>
            ))}
          </div>

          {bag.length === 0 ? (
            <div className="info-card" style={{ textAlign: 'center', padding: '36px 20px' }}>
              <p style={{ marginBottom: 6, fontWeight: 700, color: 'var(--ink)' }}>Your bag is empty</p>
              <p style={{ marginBottom: 0 }}>Pick a hot dosa, idli, pongal, or filter coffee to begin.</p>
            </div>
          ) : (
            <>
              {bag.map((item) => (
                <div key={item.key} className="bag-item">
                  <img src={item.img} alt={item.name} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ fontSize: 14, display: 'block' }}>{item.name}</strong>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                      {item.portionLabel}
                      {item.addons.length > 0 ? ` • ${item.addons.join(', ')}` : ''}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--veg-green)', marginTop: 3 }}>
                      {fmtINR(item.unitPrice * item.qty)}
                    </div>
                  </div>
                  <div className="stepper" style={{ gap: 8, padding: '3px 5px' }}>
                    <button type="button" onClick={() => onUpdateQty(item.key, -1)} aria-label="Decrease">
                      −
                    </button>
                    <strong style={{ fontSize: 13 }}>{item.qty}</strong>
                    <button type="button" onClick={() => onUpdateQty(item.key, 1)} aria-label="Increase">
                      +
                    </button>
                  </div>
                </div>
              ))}

              <div className="form-field">
                <label htmlFor="custName">Your Name *</label>
                <input
                  id="custName"
                  className="form-input"
                  placeholder="e.g. Suresh Reddy"
                  value={customer.name}
                  onChange={(e) => onCustomerChange({ ...customer, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="custPhone">Mobile Number</label>
                <input
                  id="custPhone"
                  className="form-input"
                  placeholder="e.g. 9876543210"
                  value={customer.phone}
                  onChange={(e) => onCustomerChange({ ...customer, phone: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="custAddr">
                  {mode === 'delivery' ? 'Delivery Address / Landmark *' : 'Note / Pickup Time (Optional)'}
                </label>
                <input
                  id="custAddr"
                  className="form-input"
                  placeholder={
                    mode === 'delivery' ? 'Near Railway Station, Renigunta' : 'Less spicy, extra chutney'
                  }
                  value={customer.addr}
                  onChange={(e) => onCustomerChange({ ...customer, addr: e.target.value })}
                />
              </div>

              <div className="bill-box">
                <div className="bill-row">
                  <span>Items Subtotal</span>
                  <span>{fmtINR(subtotal)}</span>
                </div>
                <div className="bill-row">
                  <span>{MODE_LABELS[mode]} Fee</span>
                  <span>{fee === 0 ? 'Free' : fmtINR(fee)}</span>
                </div>
                <div className="bill-row total">
                  <span>Total Payable</span>
                  <span style={{ color: 'var(--veg-green)' }}>{fmtINR(grandTotal)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="drawer-foot">
          <button type="button" className="btn btn-wa" onClick={onSendWhatsApp} disabled={bag.length === 0}>
            <MessageCircle size={18} />
            Order via WhatsApp • {fmtINR(grandTotal)}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCopyOrder} disabled={bag.length === 0}>
            <Copy size={16} />
            Copy Order Summary
          </button>
        </div>
      </div>
    </div>
  );
};
