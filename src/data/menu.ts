import { AddonItem, AddonTab, CategoryId, DishItem, ModeFees, PortionOption, ServiceMode } from '../types';

export const WA_NUMBER = '918309826985';
export const PHONE_DISPLAY = '8309826985';
export const STORAGE_KEY = 'sbb_renigunta_3d_v1';
export const RESTAURANT_ADDRESS = 'Bazaar Street, Renigunta - 517520, Andhra Pradesh';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sri+Balaji+Bhavan+Bazaar+Street+Renigunta+517520';

export const DISH_IMAGES: Record<DishItem['modelKey'], string> = {
  dosa: '/images/dosa.jpg',
  idli: '/images/idli.jpg',
  vada: '/images/vada.jpg',
  pongal: '/images/pongal.jpg',
  coffee: '/images/coffee.jpg',
  chutney: '/images/chutney.jpg',
};

export const CATEGORIES: { id: CategoryId; label: string; img?: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dosas', label: 'Dosas', img: DISH_IMAGES.dosa },
  { id: 'tiffins', label: 'Tiffins', img: DISH_IMAGES.idli },
  { id: 'pongal', label: 'Pongal', img: DISH_IMAGES.pongal },
  { id: 'drinks', label: 'Drinks', img: DISH_IMAGES.coffee },
  { id: 'chutneys', label: 'Chutneys', img: DISH_IMAGES.chutney },
];

export const DEFAULT_MENU: DishItem[] = [
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    sub: '10 min • Tawa roast',
    cat: 'dosas',
    price: 70,
    img: DISH_IMAGES.dosa,
    modelKey: 'dosa',
    tag: 'Signature',
    desc: 'Golden crispy fermented crepe stuffed with spiced turmeric potato masala, served with fresh sambar and coconut chutney.',
  },
  {
    id: 'idli-plate',
    name: 'Steamed Idli',
    sub: '5 min • 3 pieces',
    cat: 'tiffins',
    price: 45,
    img: DISH_IMAGES.idli,
    modelKey: 'idli',
    tag: 'Morning Favorite',
    desc: 'Soft, cloud-like steamed rice cakes served piping hot with aromatic lentil sambar and tempered coconut chutney.',
  },
  {
    id: 'medu-vada',
    name: 'Medu Vada',
    sub: '6 min • 2 pieces',
    cat: 'tiffins',
    price: 50,
    img: DISH_IMAGES.vada,
    modelKey: 'vada',
    desc: 'Crispy golden urad dal fritters tempered with crushed black pepper, ginger, and fresh curry leaves.',
  },
  {
    id: 'ghee-pongal',
    name: 'Ghee Pongal',
    sub: '7 min • Cashew ghee',
    cat: 'pongal',
    price: 75,
    img: DISH_IMAGES.pongal,
    modelKey: 'pongal',
    tag: 'Temple Style',
    desc: 'Creamy rice and moong dal slow-cooked with roasted cashews, cumin, whole pepper, and fragrant pure ghee.',
  },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    sub: '4 min • Brass davara',
    cat: 'drinks',
    price: 30,
    img: DISH_IMAGES.coffee,
    modelKey: 'coffee',
    tag: 'House Brew',
    desc: 'Strong frothy Kumbakonam-style decoction coffee poured high in a traditional gleaming brass davara tumbler.',
  },
  {
    id: 'coconut-chutney',
    name: 'Coconut Chutney',
    sub: 'Ready • Tempered',
    cat: 'chutneys',
    price: 20,
    img: DISH_IMAGES.chutney,
    modelKey: 'chutney',
    desc: 'Freshly stone-ground coconut chutney finished with sizzling mustard seeds, dry red chilli, and curry leaves.',
  },
];

export const PORTIONS: PortionOption[] = [
  { id: 'single', label: 'Single', sub: 'Serves 1', mult: 1.0, scale: 0.96 },
  { id: 'combo', label: 'Combo', sub: 'Hearty meal', mult: 1.5, scale: 1.1 },
  { id: 'family', label: 'Family', sub: 'Shares 3', mult: 2.8, scale: 1.24 },
];

export const ADDON_TABS: { id: AddonTab; label: string }[] = [
  { id: 'sides', label: 'Sides' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'chutneys', label: 'Chutneys' },
];

export const ADDONS: AddonItem[] = [
  { id: 'a-idli', name: 'Idli (2 pc)', price: 30, img: DISH_IMAGES.idli, tab: 'sides', kind: 'idli' },
  { id: 'a-vada', name: 'Medu Vada', price: 25, img: DISH_IMAGES.vada, tab: 'sides', kind: 'vada' },
  { id: 'a-pongal', name: 'Mini Pongal', price: 45, img: DISH_IMAGES.pongal, tab: 'sides', kind: 'pongal' },
  { id: 'a-coffee', name: 'Filter Coffee', price: 30, img: DISH_IMAGES.coffee, tab: 'drinks', kind: 'coffee' },
  { id: 'a-sambar', name: 'Hot Sambar', price: 20, img: DISH_IMAGES.chutney, tab: 'drinks', kind: 'sambar' },
  { id: 'a-coconut', name: 'Coconut Dip', price: 15, img: DISH_IMAGES.chutney, tab: 'chutneys', kind: 'coconut' },
  { id: 'a-allam', name: 'Allam Dip', price: 15, img: DISH_IMAGES.pongal, tab: 'chutneys', kind: 'allam' },
  { id: 'a-podi', name: 'Ghee Podi', price: 20, img: DISH_IMAGES.vada, tab: 'chutneys', kind: 'podi' },
];

export const DEFAULT_FEES: ModeFees = {
  takeaway: 10,
  dinein: 0,
  delivery: 20,
};

export const MODE_LABELS: Record<ServiceMode, string> = {
  takeaway: 'Takeaway Parcel',
  dinein: 'Dine-In',
  delivery: 'Home Delivery',
};

export const fmtINR = (value: number): string =>
  `₹${Number(value).toFixed(value % 1 === 0 ? 0 : 2)}`;
