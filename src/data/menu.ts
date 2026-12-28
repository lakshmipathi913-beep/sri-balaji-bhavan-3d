import { AddonItem, AddonTab, CategoryId, DishItem, ModeFees, PortionOption, ServiceMode } from '../types';

export const WA_NUMBER = '918309826985';
export const PHONE_DISPLAY = '8309826985';
export const STORAGE_KEY = 'sbb_renigunta_3d_v2';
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
  { id: 'all', label: 'All (18)' },
  { id: 'dosas', label: 'Dosas', img: DISH_IMAGES.dosa },
  { id: 'tiffins', label: 'Tiffins', img: DISH_IMAGES.idli },
  { id: 'pongal', label: 'Pongal', img: DISH_IMAGES.pongal },
  { id: 'meals', label: 'Meals & Thalis', img: '/images/andhra-meals.png' },
  { id: 'rice', label: 'Rice Specials', img: '/images/veg-biryani.png' },
  { id: 'breads', label: 'Breads', img: '/images/parota.png' },
  { id: 'friedrice', label: 'Fried Rice', img: '/images/gobi-fried-rice.png' },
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
    id: 'veg-pulav',
    name: 'Veg Pulav',
    sub: '12 min • Basmati rice',
    cat: 'rice',
    price: 120,
    img: '/images/veg-pulav.png',
    modelKey: 'pongal',
    desc: 'Fragrant basmati rice tossed with green peas, carrots, beans, roasted cashews, whole spices, and cool raita.',
  },
  {
    id: 'veg-biryani',
    name: 'Veg Biryani',
    sub: '15 min • Dum style',
    cat: 'rice',
    price: 150,
    img: '/images/veg-biryani.png',
    modelKey: 'pongal',
    tag: 'Bestseller',
    desc: 'Saffron-layered long-grain basmati rice slow-cooked with spiced paneer, garden vegetables, mint, and cucumber raita.',
  },
  {
    id: 'pulihora',
    name: 'Pulihora',
    sub: '8 min • Temple tamarind',
    cat: 'rice',
    price: 80,
    img: '/images/pulihora.png',
    modelKey: 'pongal',
    tag: 'Temple Style',
    desc: 'Authentic Andhra tangy tamarind rice tempered with crunchy peanuts, mustard seeds, dried red chillies, and curry leaves.',
  },
  {
    id: 'curd-rice',
    name: 'Curd Rice',
    sub: '6 min • Daddojanam',
    cat: 'rice',
    price: 75,
    img: '/images/curd-rice.png',
    modelKey: 'idli',
    desc: 'Cooling creamy yogurt rice finished with mustard-curry leaf tempering, green chilli, and ruby pomegranate arils.',
  },
  {
    id: 'andhra-meals',
    name: 'Andhra Meals',
    sub: '10 min • Full banana leaf',
    cat: 'meals',
    price: 140,
    img: '/images/andhra-meals.png',
    modelKey: 'dosa',
    tag: 'Full Feast',
    desc: 'Traditional pure veg Andhra meal with steamed rice, ghee, podi, sambar, rasam, dal pappu, curd, fry, appadam, and avakaya.',
  },
  {
    id: 'maharashtra-thali',
    name: 'Maharashtra Thali',
    sub: '12 min • Complete thali',
    cat: 'meals',
    price: 180,
    img: '/images/maharashtra-thali.png',
    modelKey: 'dosa',
    tag: 'Special Thali',
    desc: 'Wholesome Maharashtrian platter with soft chapathis, varan bhaat, batata bhaji, usal curry, koshimbir, puran poli, and chaas.',
  },
  {
    id: 'chapathi',
    name: 'Chapathi',
    sub: '8 min • 3 pieces + kurma',
    cat: 'breads',
    price: 65,
    img: '/images/chapathi.png',
    modelKey: 'dosa',
    desc: 'Soft whole-wheat chapathis lightly brushed with pure ghee and served with rich mixed vegetable kurma.',
  },
  {
    id: 'parota',
    name: 'Parota',
    sub: '10 min • 2 layered pieces',
    cat: 'breads',
    price: 75,
    img: '/images/parota.png',
    modelKey: 'dosa',
    tag: 'Flaky Favorite',
    desc: 'Golden multi-layered South Indian Malabar parotas paired with aromatic vegetable salna, onions, and fresh lime.',
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    sub: '12 min • Wok tossed',
    cat: 'friedrice',
    price: 110,
    img: '/images/veg-fried-rice.png',
    modelKey: 'pongal',
    desc: 'Smoky wok-tossed long-grain rice with crisp carrots, beans, bell peppers, sweet corn, and spring onion greens.',
  },
  {
    id: 'gobi-fried-rice',
    name: 'Gobi Fried Rice',
    sub: '14 min • Crispy gobi',
    cat: 'friedrice',
    price: 130,
    img: '/images/gobi-fried-rice.png',
    modelKey: 'pongal',
    tag: 'Popular',
    desc: 'Flavorful fried rice loaded with crispy golden-red cauliflower florets, capsicum, cabbage, and fresh spring onions.',
  },
  {
    id: 'mixed-fried-rice',
    name: 'Mixed Fried Rice',
    sub: '15 min • Loaded veg',
    cat: 'friedrice',
    price: 160,
    img: '/images/mixed-fried-rice.png',
    modelKey: 'pongal',
    tag: 'Chef Special',
    desc: 'Hearty combination of seared paneer cubes, crispy gobi, button mushrooms, sweet corn, peas, and wok-tossed rice.',
  },
  {
    id: 'mushroom-fried-rice',
    name: 'Mushroom Fried Rice',
    sub: '14 min • Fresh mushrooms',
    cat: 'friedrice',
    price: 145,
    img: '/images/mushroom-fried-rice.png',
    modelKey: 'pongal',
    desc: 'Aromatic pepper-garlic fried rice tossed with glossy golden sliced button mushrooms and crisp bell peppers.',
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
