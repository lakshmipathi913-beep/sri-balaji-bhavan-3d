export type ServiceMode = 'takeaway' | 'dinein' | 'delivery';

export type CategoryId =
  | 'all'
  | 'dosas'
  | 'tiffins'
  | 'pongal'
  | 'meals'
  | 'rice'
  | 'breads'
  | 'friedrice'
  | 'drinks'
  | 'chutneys';

export type PortionId = 'single' | 'combo' | 'family';

export type AddonTab = 'sides' | 'drinks' | 'chutneys';

export interface DishItem {
  id: string;
  name: string;
  sub: string;
  cat: Exclude<CategoryId, 'all'>;
  price: number;
  img: string;
  desc: string;
  modelKey: 'dosa' | 'idli' | 'vada' | 'pongal' | 'coffee' | 'chutney';
  tag?: string;
}

export interface PortionOption {
  id: PortionId;
  label: string;
  sub: string;
  mult: number;
  scale: number;
}

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  img: string;
  tab: AddonTab;
  kind: 'idli' | 'vada' | 'pongal' | 'coffee' | 'sambar' | 'coconut' | 'allam' | 'podi';
}

export interface BagItem {
  key: string;
  dishId: string;
  name: string;
  img: string;
  portionLabel: string;
  addons: string[];
  unitPrice: number;
  qty: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  mode: string;
  total: number;
  itemsSummary: string;
  bagSnapshot: BagItem[];
}

export interface CustomerInfo {
  name: string;
  phone: string;
  addr: string;
}

export interface ModeFees {
  takeaway: number;
  dinein: number;
  delivery: number;
}

export interface PersistedState {
  mode: ServiceMode;
  bag: BagItem[];
  liked: string[];
  orders: OrderRecord[];
  customer: CustomerInfo;
  menu: DishItem[];
  fees: ModeFees;
}
