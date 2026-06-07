import { Product, Supermarket } from '../types';

export const supermarkets: Supermarket[] = [
  { id: 'walmart', name: 'Walmart', logo: 'W', color: '#0071CE' },
  { id: 'target', name: 'Target', logo: 'T', color: '#CC0000' },
  { id: 'kroger', name: 'Kroger', logo: 'K', color: '#0066B2' },
  { id: 'costco', name: 'Costco', logo: 'C', color: '#E31837' },
  { id: 'wholefoods', name: 'Whole Foods', logo: 'WF', color: '#198038' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Basmati Rice',
    brand: 'India Gate',
    category: 'Grains & Rice',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 7.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 8.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 7.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 6.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 9.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '2',
    name: 'Long Grain White Rice',
    brand: 'Uncle Ben\'s',
    category: 'Grains & Rice',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 3.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 4.29, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 3.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 5.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 5.49, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '3',
    name: 'Jasmine Rice',
    brand: 'Thai Kitchen',
    category: 'Grains & Rice',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 6.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 8.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 6.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '4',
    name: 'Coca-Cola Classic',
    brand: 'Coca-Cola',
    category: 'Beverages',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 6.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 7.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 6.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '5',
    name: 'Coca-Cola Zero Sugar',
    brand: 'Coca-Cola',
    category: 'Beverages',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.29, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 7.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 6.49, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '6',
    name: 'Diet Coke',
    brand: 'Coca-Cola',
    category: 'Beverages',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.78, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.89, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.39, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 7.49, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 6.29, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '7',
    name: 'Whole Milk',
    brand: 'Organic Valley',
    category: 'Dairy',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 6.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 8.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 6.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '8',
    name: 'Whole Milk',
    brand: 'Horizon Organic',
    category: 'Dairy',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 6.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 6.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 6.29, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 9.49, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 7.49, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '9',
    name: '2% Reduced Fat Milk',
    brand: 'Lactaid',
    category: 'Dairy',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 4.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.29, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 4.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 6.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '10',
    name: 'Extra Virgin Olive Oil',
    brand: 'California Olive Ranch',
    category: 'Oils & Vinegars',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 11.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 12.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 11.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 16.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 13.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '11',
    name: 'Pasta Sauce Marinara',
    brand: 'Rao\'s',
    category: 'Pasta & Sauces',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 8.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 9.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 8.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 11.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 9.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '12',
    name: 'Spaghetti Pasta',
    brand: 'Barilla',
    category: 'Pasta & Grains',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 2.18, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 2.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 1.99, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 3.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 2.79, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '13',
    name: 'Chicken Breast',
    brand: 'Perdue',
    category: 'Meat & Poultry',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 9.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 10.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 9.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 12.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 11.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '14',
    name: 'Ground Beef 80/20',
    brand: 'Grass-Fed Organic',
    category: 'Meat & Poultry',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 8.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 9.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 8.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 10.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 11.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '15',
    name: 'Atlantic Salmon Fillet',
    brand: 'Wild Caught',
    category: 'Seafood',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 12.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 14.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 12.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 15.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 14.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '16',
    name: 'Avocados',
    brand: ' Hass',
    category: 'Produce',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 4.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 4.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 6.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '17',
    name: 'Bananas',
    brand: 'Organic',
    category: 'Produce',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 0.69, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 0.79, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 0.59, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 0.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 0.89, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '18',
    name: 'Bread Whole Wheat',
    brand: 'Dave\'s Killer Bread',
    category: 'Bakery',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 5.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 5.29, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 7.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '19',
    name: 'Orange Juice',
    brand: 'Tropicana',
    category: 'Beverages',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 4.98, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 5.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 4.79, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 6.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 5.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
  {
    id: '20',
    name: 'Eggs Large',
    brand: 'Vital Farms',
    category: 'Dairy',
    image: '',
    prices: [
      { supermarketId: 'walmart', price: 6.99, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'target', price: 7.49, currency: 'USD', lastUpdated: '2024-01-15' },
      { supermarketId: 'kroger', price: 6.49, currency: 'USD', lastUpdated: '2024-01-14' },
      { supermarketId: 'costco', price: 8.99, currency: 'USD', lastUpdated: '2024-01-13' },
      { supermarketId: 'wholefoods', price: 7.99, currency: 'USD', lastUpdated: '2024-01-15' },
    ],
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getSupermarketById = (id: string): Supermarket | undefined => {
  return supermarkets.find((s) => s.id === id);
};

export const searchProductsByKeyword = (keyword: string): Product[] => {
  const lowerKeyword = keyword.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerKeyword) ||
      product.brand.toLowerCase().includes(lowerKeyword) ||
      product.category.toLowerCase().includes(lowerKeyword)
  );
};