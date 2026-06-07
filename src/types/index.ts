export interface Price {
  supermarketId: string;
  price: number;
  currency: string;
  lastUpdated: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  prices: Price[];
}

export interface Supermarket {
  id: string;
  name: string;
  logo: string;
  color: string;
}

export interface ComparisonResult {
  product: Product;
  prices: Price[];
  bestPrice: Price;
  savings: number;
  savingsPercent: number;
}

export interface User {
  email: string;
  name: string;
}

export interface SearchFilters {
  supermarkets: string[];
  sortBy: 'lowest' | 'highest' | 'name';
  minPrice?: number;
  maxPrice?: number;
  keyword?: string;
  category?: string;
}

export interface SearchState {
  results: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
  filters: SearchFilters;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface SupermarketsState {
  list: Supermarket[];
  selected: string[];
  loading: boolean;
}

export interface ComparisonState {
  isModalOpen: boolean;
  comparisonData: ComparisonResult | null;
  selectedSupermarkets: string[];
  loading: boolean;
  error: string | null;
}
