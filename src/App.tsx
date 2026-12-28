import { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Receipt,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Download,
} from 'lucide-react';
import {
  ADDONS,
  CATEGORIES,
  DEFAULT_FEES,
  DEFAULT_MENU,
  MAPS_URL,
  MODE_LABELS,
  PHONE_DISPLAY,
  PORTIONS,
  RESTAURANT_ADDRESS,
  STORAGE_KEY,
  WA_NUMBER,
  fmtINR,
} from './data/menu';
import {
  BagItem,
  CategoryId,
  CustomerInfo,
  DishItem,
  ModeFees,
  OrderRecord,
  PersistedState,
  PortionOption,
  ServiceMode,
} from './types';
import { DishStage3D } from './components/DishStage3D';
import { CustomizerModal } from './components/CustomizerModal';
import { BagDrawer } from './components/BagDrawer';
import { AdminModal } from './components/AdminModal';

type ActiveTab = 'menu' | 'orders' | 'info';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const loadPersisted = (): Partial<PersistedState> => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as Partial<PersistedState>;
  } catch {
    return {};
  }
};

export function App() {
  const saved = useMemo(() => loadPersisted(), []);

  const [mode, setMode] = useState<ServiceMode>(saved.mode || 'takeaway');
  const [menu, setMenu] = useState<DishItem[]>(
    Array.isArray(saved.menu) && saved.menu.length > 0 ? saved.menu : DEFAULT_MENU
  );
  const [fees, setFees] = useState<ModeFees>(
    saved.fees ? { ...DEFAULT_FEES, ...saved.fees } : DEFAULT_FEES
  );
  const [bag, setBag] = useState<BagItem[]>(Array.isArray(saved.bag) ? saved.bag : []);
  const [liked, setLiked] = useState<string[]>(
    Array.isArray(saved.liked) ? saved.liked : ['masala-dosa', 'filter-coffee']
  );
  const [orders, setOrders] = useState<OrderRecord[]>(Array.isArray(saved.orders) ? saved.orders : []);
  const [customer, setCustomer] = useState<CustomerInfo>(
    saved.customer || { name: '', phone: '', addr: '' }
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('menu');
  const [category, setCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const [heroDishId, setHeroDishId] = useState<string>(menu[0]?.id || 'masala-dosa');
  const [plateStyle, setPlateStyle] = useState<'leaf' | 'brass'>('leaf');
  const [customizingDish, setCustomizingDish] = useState<DishItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState<{ title: string; sub: string } | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  /* Persist state to localStorage */
  useEffect(() => {
    try {
      const payload: PersistedState = { mode, bag, liked, orders, customer, menu, fees };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [mode, bag, liked, orders, customer, menu, fees]);

  /* Capture PWA install prompt for mobile native-like install */
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const showToast = (title: string, sub = '') => {
    setToast({ title, sub });
    window.setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 2400);
  };

  /* Live store status based on IST hour */
  const currentHourIST = useMemo(() => {
    const ist = new Date(
      new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
    );
    return ist.getHours();
  }, []);
  const isOpen = currentHourIST >= 6 && currentHourIST < 22;

  const heroDish = useMemo(
    () => menu.find((m) => m.id === heroDishId) || menu[0],
    [menu, heroDishId]
  );

  const heroPreviewAddons = useMemo(
    () =>
      heroDish.modelKey === 'dosa'
        ? ADDONS.filter((a) => a.id === 'a-coffee')
        : heroDish.modelKey === 'idli'
        ? ADDONS.filter((a) => a.id === 'a-vada')
        : [],
    [heroDish.modelKey]
  );

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menu.filter((item) => {
      const matchCat = category === 'all' || item.cat === category;
      const matchFav = !onlyFavs || liked.includes(item.id);
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return matchCat && matchFav && matchQ;
    });
  }, [menu, category, onlyFavs, liked, searchQuery]);

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  const toggleFav = (id: string) => {
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const addToBag = ({
    dish,
    portion,
    addonNames,
    unitPrice,
    qty,
  }: {
    dish: DishItem;
    portion: PortionOption;
    addonNames: string[];
    unitPrice: number;
    qty: number;
  }) => {
    const key = `${dish.id}|${portion.id}|${[...addonNames].sort().join(',')}`;
    setBag((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          key,
          dishId: dish.id,
          name: dish.name,
          img: dish.img,
          portionLabel: portion.label,
          addons: addonNames,
          unitPrice,
          qty,
        },
      ];
    });
    setCustomizingDish(null);
    showToast(`${dish.name} added`, `${portion.label} • ${fmtINR(unitPrice * qty)}`);
  };

  const quickAdd = (dish: DishItem) => {
    addToBag({
      dish,
      portion: PORTIONS[0],
      addonNames: [],
      unitPrice: dish.price,
      qty: 1,
    });
  };

  const updateBagQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const formatOrderText = (orderId: string): string => {
    const subtotal = bag.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const fee = bag.length > 0 ? fees[mode] : 0;
    const total = subtotal + fee;
    const lines = [
      `*Sri Balaji Bhavan — Pure Veg (Renigunta)*`,
      `Order #${orderId} | ${MODE_LABELS[mode]}`,
      `────────────────────`,
      ...bag.map(
        (i) =>
          `• ${i.qty}x ${i.name} (${i.portionLabel})${
            i.addons.length ? ` + ${i.addons.join(', ')}` : ''
          } — ${fmtINR(i.unitPrice * i.qty)}`
      ),
      `────────────────────`,
      `Subtotal: ${fmtINR(subtotal)}`,
      `${MODE_LABELS[mode]} Fee: ${fee === 0 ? 'Free' : fmtINR(fee)}`,
      `*Total: ${fmtINR(total)}*`,
      ``,
      `Customer: ${customer.name || 'Guest'}`,
      customer.phone ? `Phone: ${customer.phone}` : '',
      customer.addr ? `Address/Note: ${customer.addr}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    if (bag.length === 0) return showToast('Bag is empty', 'Add a dish first');
    if (!customer.name.trim()) return showToast('Enter your name', 'Required for order slip');
    if (mode === 'delivery' && !customer.addr.trim()) {
      return showToast('Enter delivery address', 'Landmark required for delivery');
    }

    const orderId = `SBB${String(Date.now()).slice(-5)}`;
    const subtotal = bag.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const total = subtotal + fees[mode];
    const text = formatOrderText(orderId);

    const record: OrderRecord = {
      id: orderId,
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      mode: MODE_LABELS[mode],
      total,
      itemsSummary: bag.map((i) => `${i.qty}× ${i.name}`).join(', '),
      bagSnapshot: [...bag],
    };

    setOrders((prev) => [record, ...prev].slice(0, 20));
    setBag([]);
    setBagOpen(false);
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    showToast(`Order #${orderId} ready!`, `Opening WhatsApp to ${PHONE_DISPLAY}`);
  };

  const handleCopyOrder = () => {
    if (bag.length === 0) return showToast('Bag is empty', 'Add a dish first');
    const text = formatOrderText(`SBB${String(Date.now()).slice(-5)}`);
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast('Order summary copied!', 'Paste directly into WhatsApp or SMS');
  };

  const handleInstallPWA = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      showToast('App installed!', 'Find Sri Balaji Bhavan on your home screen');
    }
    setInstallPrompt(null);
  };

  return (
    <div>
      {/* Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand"
            onClick={() => {
              setActiveTab('menu');
              setOnlyFavs(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img src="/logo.png" alt="Sri Balaji Bhavan logo" className="brand-logo" />
            <div>
              <div className="brand-title">Sri Balaji Bhavan</div>
              <div className="brand-sub">
                <span className={`status-dot ${isOpen ? '' : 'closed'}`} />
                {isOpen ? 'Open Now • Renigunta' : 'Opens 6:00 AM • Pre-Order'}
              </div>
            </div>
          </button>

          <nav className="header-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`nav-link ${activeTab === 'menu' && !onlyFavs ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('menu');
                setOnlyFavs(false);
              }}
            >
              Menu
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Orders ({orders.length})
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'info' ? 'active' : ''}`}
              onClick={() => setActiveTab('info')}
            >
              Location &amp; Hours
            </button>
          </nav>

          <div className="header-actions">
            {installPrompt && (
              <button
                type="button"
                className="icon-action"
                onClick={handleInstallPWA}
                title="Install mobile app"
              >
                <Download size={16} />
                <span className="hide-xs">Install</span>
              </button>
            )}
            <button
              type="button"
              className="icon-action"
              onClick={() => setAdminOpen(true)}
              aria-label="Open menu and price manager"
              title="Menu & Price Manager"
            >
              <Settings size={17} />
            </button>
            <button
              type="button"
              className="icon-action primary"
              onClick={() => setBagOpen(true)}
              aria-label={`Open bag with ${bagCount} items`}
            >
              <ShoppingBag size={16} />
              <span>Bag</span>
              <span className="cart-badge">{bagCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {activeTab === 'menu' && (
          <>
            {/* Editorial Hero with Live 3D Plate Stage */}
            <section className="hero-section">
              <div className="container hero-grid">
                <div>
                  <div className="hero-eyebrow">
                    <span className="veg-mark" aria-hidden="true" />
                    Pure Vegetarian South Indian Kitchen
                  </div>
                  <h1 className="hero-title">
                    Hot tiffins, <br />
                    <span className="serif-italic">crafted fresh</span> in Renigunta.
                  </h1>
                  <p className="hero-copy">
                    From crisp golden masala dosas and cloud-soft steamed idlis to frothy brass
                    davara filter coffee. Rotate every dish in interactive 3D, customize your
                    banana-leaf plate, and send your order straight to our kitchen on WhatsApp.
                  </p>

                  <div className="mode-switcher" role="group" aria-label="Order service mode">
                    {(['takeaway', 'dinein', 'delivery'] as ServiceMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`mode-btn ${mode === m ? 'active' : ''}`}
                        onClick={() => setMode(m)}
                      >
                        {m === 'takeaway'
                          ? `Takeaway ₹${fees.takeaway}`
                          : m === 'dinein'
                          ? 'Dine-In Free'
                          : `Delivery ₹${fees.delivery}`}
                      </button>
                    ))}
                  </div>

                  <div className="hero-ctas">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setCustomizingDish(heroDish)}
                    >
                      <Sparkles size={17} />
                      Customize {heroDish.name} in 3D
                    </button>
                    <a className="btn btn-secondary" href={`tel:+${WA_NUMBER}`}>
                      <Phone size={16} />
                      Call {PHONE_DISPLAY}
                    </a>
                  </div>

                  <div className="hero-meta">
                    <span>
                      <MapPin size={15} /> Bazaar Street, Renigunta - 517520
                    </span>
                    <span>
                      <Clock size={15} /> Daily 6:00 AM – 10:00 PM
                    </span>
                  </div>
                </div>

                {/* Live 3D Showcase Card */}
                <div className="hero-stage-card">
                  <div className="stage-top-bar">
                    <div>
                      <div className="stage-label">{heroDish.name}</div>
                      <div className="stage-sub">
                        {heroDish.sub} • {fmtINR(heroDish.price)}
                      </div>
                    </div>
                    <div className="platter-toggle" role="group" aria-label="Serving style">
                      <button
                        type="button"
                        className={plateStyle === 'leaf' ? 'active' : ''}
                        onClick={() => setPlateStyle('leaf')}
                      >
                        Banana Leaf
                      </button>
                      <button
                        type="button"
                        className={plateStyle === 'brass' ? 'active' : ''}
                        onClick={() => setPlateStyle('brass')}
                      >
                        Brass Thali
                      </button>
                    </div>
                  </div>

                  <DishStage3D
                    dish={heroDish}
                    portionScale={1.0}
                    selectedAddons={heroPreviewAddons}
                    plateStyle={plateStyle}
                    autoRotate
                  />

                  <div className="stage-dish-pills" role="list" aria-label="Select dish in 3D viewer">
                    {menu.slice(0, 6).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`stage-pill ${heroDish.id === item.id ? 'active' : ''}`}
                        onClick={() => setHeroDishId(item.id)}
                      >
                        <img src={item.img} alt={item.name} />
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Menu Grid Section */}
            <section className="section-block" id="menu">
              <div className="container">
                <div className="section-head">
                  <div>
                    <h2 className="section-title">Today&apos;s Pure Veg Menu</h2>
                    <p className="section-subtitle">
                      Tap any dish to customize portion &amp; add-ons on a live 3D platter.
                    </p>
                  </div>
                </div>

                <div className="toolbar-row">
                  <div className="search-box">
                    <Search size={17} />
                    <input
                      type="search"
                      className="search-input"
                      placeholder="Search dosa, idli, pongal, filter coffee..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Search menu items"
                    />
                  </div>
                  <button
                    type="button"
                    className={`fav-toggle ${onlyFavs ? 'active' : ''}`}
                    onClick={() => setOnlyFavs((f) => !f)}
                  >
                    <Heart size={15} fill={onlyFavs ? 'currentColor' : 'none'} />
                    Favorites ({liked.length})
                  </button>
                </div>

                <div className="cat-strip" role="tablist" aria-label="Menu categories">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`cat-chip ${category === cat.id ? 'active' : ''}`}
                      onClick={() => setCategory(cat.id)}
                    >
                      {cat.img && <img src={cat.img} alt="" />}
                      {cat.label}
                    </button>
                  ))}
                </div>

                {filteredMenu.length === 0 ? (
                  <div className="info-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
                    <p style={{ fontWeight: 700, color: 'var(--ink)' }}>No matching dishes found.</p>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setCategory('all');
                        setSearchQuery('');
                        setOnlyFavs(false);
                      }}
                    >
                      Show All Dishes
                    </button>
                  </div>
                ) : (
                  <div className="menu-grid">
                    {filteredMenu.map((item) => {
                      const isLiked = liked.includes(item.id);
                      return (
                        <article key={item.id} className="dish-card">
                          <div className="dish-media">
                            <img src={item.img} alt={item.name} loading="lazy" />
                            {item.tag && <span className="dish-tag">{item.tag}</span>}
                            <button
                              type="button"
                              className={`fav-btn ${isLiked ? 'liked' : ''}`}
                              onClick={() => toggleFav(item.id)}
                              aria-label={isLiked ? `Remove ${item.name} from favorites` : `Save ${item.name}`}
                            >
                              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                          <div className="dish-body">
                            <div className="dish-title-row">
                              <h3 className="dish-name">{item.name}</h3>
                              <span className="dish-price">{fmtINR(item.price)}</span>
                            </div>
                            <div className="dish-sub">{item.sub}</div>
                            <p className="dish-desc">{item.desc}</p>
                            <div className="dish-actions">
                              <button
                                type="button"
                                className="btn-customize"
                                onClick={() => setCustomizingDish(item)}
                              >
                                <Sparkles size={14} />
                                3D Customize
                              </button>
                              <button
                                type="button"
                                className="btn-quick-add"
                                onClick={() => quickAdd(item)}
                              >
                                <Plus size={15} />
                                Add
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {activeTab === 'orders' && (
          <section className="section-block">
            <div className="container">
              <div className="section-head">
                <div>
                  <h2 className="section-title">Your Order History</h2>
                  <p className="section-subtitle">Recent orders saved on this device.</p>
                </div>
              </div>
              {orders.length === 0 ? (
                <div className="info-card" style={{ textAlign: 'center', padding: '44px 20px' }}>
                  <p style={{ fontWeight: 700, color: 'var(--ink)' }}>No past orders yet.</p>
                  <button type="button" className="btn btn-primary" onClick={() => setActiveTab('menu')}>
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  {orders.map((order) => (
                    <div key={order.id} className="order-card">
                      <div>
                        <strong style={{ fontSize: 15 }}>
                          #{order.id} • {order.mode}
                        </strong>
                        <div style={{ fontSize: 13.5, color: 'var(--ink-soft)', marginTop: 3 }}>
                          {order.itemsSummary}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>{order.date}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <strong style={{ fontSize: 17, color: 'var(--veg-green)' }}>
                          {fmtINR(order.total)}
                        </strong>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          style={{ padding: '8px 14px', fontSize: 12.5 }}
                          onClick={() => {
                            setBag(order.bagSnapshot);
                            setBagOpen(true);
                            showToast(`Loaded #${order.id}`, 'Ready to reorder');
                          }}
                        >
                          Reorder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeTab === 'info' && (
          <section className="section-block">
            <div className="container">
              <div className="section-head">
                <div>
                  <h2 className="section-title">Visit Sri Balaji Bhavan</h2>
                  <p className="section-subtitle">Serving authentic pure vegetarian tiffins in Renigunta.</p>
                </div>
              </div>
              <div className="panel-grid">
                <div className="info-card">
                  <h3>Location &amp; Contact</h3>
                  <div className="info-list">
                    <div className="info-row">
                      <div className="info-icon">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <strong>Address</strong>
                        <div style={{ color: 'var(--muted)' }}>{RESTAURANT_ADDRESS}</div>
                      </div>
                    </div>
                    <div className="info-row">
                      <div className="info-icon">
                        <Clock size={18} />
                      </div>
                      <div>
                        <strong>Opening Hours</strong>
                        <div style={{ color: 'var(--muted)' }}>Open daily • 6:00 AM – 10:00 PM IST</div>
                      </div>
                    </div>
                    <div className="info-row">
                      <div className="info-icon">
                        <Phone size={18} />
                      </div>
                      <div>
                        <strong>Phone &amp; WhatsApp Orders</strong>
                        <div style={{ color: 'var(--muted)' }}>+91 {PHONE_DISPLAY}</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
                    <a className="btn btn-primary" href={MAPS_URL} target="_blank" rel="noreferrer">
                      <MapPin size={16} /> Open in Google Maps
                    </a>
                    <a
                      className="btn btn-wa"
                      href={`https://wa.me/${WA_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={16} /> WhatsApp Us
                    </a>
                  </div>
                </div>

                <div className="info-card">
                  <h3>Install as Mobile App</h3>
                  <p>
                    Install Sri Balaji Bhavan right on your Android or iPhone home screen for instant
                    offline menu access, 3D plate preview, and one-tap WhatsApp ordering.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                    <a
                      className="btn btn-primary"
                      href="/downloads/sri-balaji-bhavan.apk"
                      download="Sri-Balaji-Bhavan-3D.apk"
                    >
                      <Download size={16} /> Download Android APK
                    </a>
                    {installPrompt && (
                      <button type="button" className="btn btn-dark" onClick={handleInstallPWA}>
                        <Download size={16} /> Install Web App
                      </button>
                    )}
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>
                    On iPhone Safari or Chrome, you can also tap{' '}
                    <strong>Share / Menu → Add to Home Screen</strong>.
                  </p>
                  <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '20px 0' }} />
                  <h3>Owner Tools</h3>
                  <p>Update dish prices, add daily specials, or change delivery charges live.</p>
                  <button type="button" className="btn btn-secondary" onClick={() => setAdminOpen(true)}>
                    <Settings size={16} /> Open Menu &amp; Price Manager
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/logo.png" alt="Sri Balaji Bhavan logo" className="footer-logo" />
            <span>
              <strong style={{ color: 'var(--ink)' }}>Sri Balaji Bhavan</strong> • Pure Veg •{' '}
              {RESTAURANT_ADDRESS}
            </span>
          </div>
          <div>
            Phone: <a href={`tel:+${WA_NUMBER}`}>{PHONE_DISPLAY}</a> • Daily 6 AM – 10 PM
          </div>
        </div>
      </footer>

      {/* Mobile Native-Style Bottom Dock */}
      <nav className="mobile-dock" aria-label="Mobile navigation">
        <button
          type="button"
          className={`dock-btn ${activeTab === 'menu' && !onlyFavs ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('menu');
            setOnlyFavs(false);
          }}
        >
          <Home size={19} />
          Home
        </button>
        <button
          type="button"
          className={`dock-btn ${activeTab === 'menu' && onlyFavs ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('menu');
            setOnlyFavs(true);
          }}
        >
          <Heart size={19} />
          Saved
        </button>
        <button
          type="button"
          className={`dock-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <Receipt size={19} />
          Orders
        </button>
        <button
          type="button"
          className={`dock-btn ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          <MapPin size={19} />
          Visit
        </button>
      </nav>

      {/* Modals & Drawers */}
      {customizingDish && (
        <CustomizerModal
          dish={customizingDish}
          plateStyle={plateStyle}
          onPlateStyleChange={setPlateStyle}
          onClose={() => setCustomizingDish(null)}
          onAdd={addToBag}
        />
      )}

      <BagDrawer
        open={bagOpen}
        bag={bag}
        mode={mode}
        fees={fees}
        customer={customer}
        onClose={() => setBagOpen(false)}
        onModeChange={setMode}
        onCustomerChange={setCustomer}
        onUpdateQty={updateBagQty}
        onClearBag={() => setBag([])}
        onSendWhatsApp={handleSendWhatsApp}
        onCopyOrder={handleCopyOrder}
      />

      {adminOpen && (
        <AdminModal
          menu={menu}
          fees={fees}
          onClose={() => setAdminOpen(false)}
          onUpdatePrice={(id, price) => {
            setMenu((prev) => prev.map((item) => (item.id === id ? { ...item, price } : item)));
            showToast('Price updated!', `Saved live at ₹${price}`);
          }}
          onDeleteItem={(id) => {
            if (menu.length <= 1) return showToast('Keep at least 1 dish');
            setMenu((prev) => prev.filter((item) => item.id !== id));
            showToast('Dish removed');
          }}
          onAddItem={(item) => {
            setMenu((prev) => [item, ...prev]);
            showToast('New dish added!', `${item.name} — ${fmtINR(item.price)}`);
          }}
          onSaveFees={(nextFees) => {
            setFees(nextFees);
            showToast('Service fees saved!', 'Applied to checkout immediately');
          }}
          onResetMenu={() => {
            setMenu(DEFAULT_MENU);
            setFees(DEFAULT_FEES);
            showToast('Menu restored', 'Default items and prices loaded');
          }}
        />
      )}

      {/* Toast */}
      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        <strong>{toast?.title}</strong>
        {toast?.sub && <span>{toast.sub}</span>}
      </div>
    </div>
  );
}

export default App;
