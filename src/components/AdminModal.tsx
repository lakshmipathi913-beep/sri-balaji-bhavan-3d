import React, { useState } from 'react';
import { X, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { DISH_IMAGES } from '../data/menu';
import { CategoryId, DishItem, ModeFees } from '../types';

interface AdminModalProps {
  menu: DishItem[];
  fees: ModeFees;
  onClose: () => void;
  onUpdatePrice: (id: string, price: number) => void;
  onDeleteItem: (id: string) => void;
  onAddItem: (item: DishItem) => void;
  onSaveFees: (fees: ModeFees) => void;
  onResetMenu: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  menu,
  fees,
  onClose,
  onUpdatePrice,
  onDeleteItem,
  onAddItem,
  onSaveFees,
  onResetMenu,
}) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [cat, setCat] = useState<Exclude<CategoryId, 'all'>>('dosas');
  const [sub, setSub] = useState('');
  const [desc, setDesc] = useState('');
  const [modelKey, setModelKey] = useState<DishItem['modelKey']>('dosa');

  const [takeaway, setTakeaway] = useState(fees.takeaway);
  const [dinein, setDinein] = useState(fees.dinein);
  const [delivery, setDelivery] = useState(fees.delivery);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.round(Number(price));
    if (!name.trim() || !numericPrice || numericPrice <= 0) return;

    onAddItem({
      id: `item-${Date.now()}`,
      name: name.trim(),
      sub: sub.trim() || 'Fresh pure veg',
      cat,
      price: numericPrice,
      img: DISH_IMAGES[modelKey],
      modelKey,
      desc: desc.trim() || 'Prepared fresh at Sri Balaji Bhavan, Bazaar Street, Renigunta.',
    });

    setName('');
    setPrice('');
    setSub('');
    setDesc('');
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Menu and price manager">
      <div className="modal-card single-col">
        <div className="modal-header" style={{ marginBottom: 18 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>Menu &amp; Price Manager</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              Changes update the live menu, 3D plate preview, and checkout totals instantly.
            </p>
          </div>
          <button type="button" className="close-circle" onClick={onClose} aria-label="Close manager">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleAdd} className="admin-grid-form" style={{ marginBottom: 20 }}>
          <div className="form-field">
            <label htmlFor="newName">Dish Name *</label>
            <input
              id="newName"
              className="form-input"
              placeholder="e.g. Ghee Roast Dosa"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="newPrice">Price (₹) *</label>
            <input
              id="newPrice"
              type="number"
              min={1}
              className="form-input"
              placeholder="95"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="newCat">Category</label>
            <select
              id="newCat"
              className="form-input"
              value={cat}
              onChange={(e) => setCat(e.target.value as Exclude<CategoryId, 'all'>)}
            >
              <option value="dosas">Dosas</option>
              <option value="tiffins">Tiffins</option>
              <option value="pongal">Pongal</option>
              <option value="meals">Meals &amp; Thalis</option>
              <option value="rice">Rice Specials</option>
              <option value="breads">Breads</option>
              <option value="friedrice">Fried Rice</option>
              <option value="drinks">Drinks</option>
              <option value="chutneys">Chutneys</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="newModel">3D Model &amp; Photo</label>
            <select
              id="newModel"
              className="form-input"
              value={modelKey}
              onChange={(e) => setModelKey(e.target.value as DishItem['modelKey'])}
            >
              <option value="dosa">Masala Dosa</option>
              <option value="idli">Steamed Idli</option>
              <option value="vada">Medu Vada</option>
              <option value="pongal">Ghee Pongal</option>
              <option value="coffee">Filter Coffee</option>
              <option value="chutney">Coconut Chutney</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="newSub">Prep Note</label>
            <input
              id="newSub"
              className="form-input"
              placeholder="10 min • Pure ghee"
              value={sub}
              onChange={(e) => setSub(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="newDesc">Description</label>
            <input
              id="newDesc"
              className="form-input"
              placeholder="Short dish description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ gridColumn: '1 / -1' }}>
            <Plus size={16} />
            Add Dish to Menu
          </button>
        </form>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Service Fees (₹)</h3>
          <div className="portion-grid">
            <div className="form-field">
              <label htmlFor="feeTake">Takeaway</label>
              <input
                id="feeTake"
                type="number"
                min={0}
                className="form-input"
                value={takeaway}
                onChange={(e) => setTakeaway(Number(e.target.value))}
              />
            </div>
            <div className="form-field">
              <label htmlFor="feeDine">Dine-In</label>
              <input
                id="feeDine"
                type="number"
                min={0}
                className="form-input"
                value={dinein}
                onChange={(e) => setDinein(Number(e.target.value))}
              />
            </div>
            <div className="form-field">
              <label htmlFor="feeDel">Delivery</label>
              <input
                id="feeDel"
                type="number"
                min={0}
                className="form-input"
                value={delivery}
                onChange={(e) => setDelivery(Number(e.target.value))}
              />
            </div>
          </div>
          <button
            type="button"
            className="btn btn-dark"
            style={{ width: '100%', marginTop: 10 }}
            onClick={() =>
              onSaveFees({
                takeaway: Math.max(0, Math.round(takeaway || 0)),
                dinein: Math.max(0, Math.round(dinein || 0)),
                delivery: Math.max(0, Math.round(delivery || 0)),
              })
            }
          >
            Save Service Fees
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800 }}>Live Menu Items ({menu.length})</h3>
            <button type="button" className="nav-link" onClick={onResetMenu} style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
              <RotateCcw size={14} /> Restore Defaults
            </button>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {menu.map((item) => (
              <div key={item.id} className="admin-row">
                <img src={item.img} alt={item.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong style={{ fontSize: 13.5, display: 'block' }}>{item.name}</strong>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)', textTransform: 'capitalize' }}>
                    {item.cat}
                  </span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>₹</span>
                <input
                  type="number"
                  min={1}
                  className="form-input"
                  style={{ width: 78, padding: '6px 8px' }}
                  value={item.price}
                  onChange={(e) => onUpdatePrice(item.id, Math.max(1, Math.round(Number(e.target.value) || 1)))}
                />
                <button
                  type="button"
                  className="close-circle"
                  style={{ width: 32, height: 32, color: 'var(--danger)' }}
                  onClick={() => onDeleteItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
