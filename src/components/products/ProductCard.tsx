import React from 'react';
import { TrendingDown, TrendingUp, Package } from 'lucide-react';
import { Product, Supermarket } from '../../types';
import { formatPrice } from '../../utils/formatters';
import { Button } from '../common';

interface ProductCardProps {
  product: Product;
  supermarkets: Supermarket[];
  selectedSupermarkets: string[];
  onCompare: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  supermarkets,
  selectedSupermarkets,
  onCompare,
}) => {
  // Filter prices based on selected supermarkets
  const relevantPrices = product.prices.filter((price) =>
    selectedSupermarkets.length === 0 || selectedSupermarkets.includes(price.supermarketId)
  );

  // Find lowest and highest prices
  const prices = relevantPrices.map((p) => p.price);
  const lowestPrice = prices.length > 0 ? Math.min(...prices) : null;
  const highestPrice = prices.length > 0 ? Math.max(...prices) : null;
  const priceDiff = lowestPrice !== null && highestPrice !== null ? highestPrice - lowestPrice : 0;

  // Get best price supermarket
  const bestPrice = relevantPrices.find((p) => p.price === lowestPrice);
  const bestSupermarket = bestPrice
    ? supermarkets.find((s) => s.id === bestPrice.supermarketId)
    : null;

  // Get average price
  const avgPrice = prices.length > 0 ? prices.reduce((a, b) => a + b, 0) / prices.length : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      {/* Product Image Placeholder */}
      <div className="h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
        <Package className="w-12 h-12 text-slate-300" />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-semibold text-slate-800 line-clamp-2 leading-tight">
            {product.name}
          </h3>
          <p className="text-sm text-slate-500 mt-1">{product.brand}</p>
          <p className="text-xs text-slate-400 mt-0.5">{product.category}</p>
        </div>

        {/* Price Info */}
        {prices.length > 0 ? (
          <div className="space-y-2">
            {/* Lowest Price */}
            {lowestPrice !== null && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Best Price</span>
                <span className="text-lg font-bold text-emerald-600">
                  {formatPrice(lowestPrice)}
                </span>
              </div>
            )}

            {/* Average Price */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Average</span>
              <span className="text-sm text-slate-700">{formatPrice(avgPrice)}</span>
            </div>

            {/* Price Range */}
            {priceDiff > 0 && (
              <div className="flex items-center gap-1 text-xs text-amber-600">
                <TrendingUp className="w-3 h-3" />
                <span>Save up to {formatPrice(priceDiff)}</span>
              </div>
            )}

            {/* Best Supermarket Badge */}
            {bestSupermarket && (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: bestSupermarket.color }}
                >
                  {bestSupermarket.logo}
                </span>
                <span className="text-xs text-slate-600">at {bestSupermarket.name}</span>
                <span className="ml-auto px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                  Best Deal
                </span>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-slate-400 text-center py-2">No prices available</p>
        )}

        {/* Compare Button */}
        <Button
          variant="primary"
          size="sm"
          className="w-full mt-4"
          onClick={onCompare}
        >
          Compare Prices
        </Button>
      </div>

      {/* Price Count Badge */}
      <div className="px-4 pb-4 pt-0">
        <p className="text-xs text-slate-400 text-center">
          {prices.length} price{prices.length !== 1 ? 's' : ''} found
        </p>
      </div>
    </div>
  );
};

export default ProductCard;