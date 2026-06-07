import React from 'react';
import { ProductCard } from './ProductCard';
import { Product, Supermarket } from '../../types';
import { LoadingSpinner, EmptyState } from '../common';
import { Package } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  supermarkets: Supermarket[];
  selectedSupermarkets: string[];
  loading?: boolean;
  onCompare: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  supermarkets,
  selectedSupermarkets,
  loading = false,
  onCompare,
}) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-slate-500">Searching for products...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try searching with different keywords like 'rice', 'coca cola', or 'whole milk'"
        icon={<Package className="w-12 h-12 text-slate-400" />}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <ProductCard
            product={product}
            supermarkets={supermarkets}
            selectedSupermarkets={selectedSupermarkets}
            onCompare={() => onCompare(product)}
          />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;