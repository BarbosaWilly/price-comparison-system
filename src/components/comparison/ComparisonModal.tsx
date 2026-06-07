import React from 'react';
import { X, TrendingDown, Check, AlertCircle, Loader2 } from 'lucide-react';
import { Product, Supermarket, Price, ComparisonResult } from '../../types';
import { formatPrice, formatDate } from '../../utils/formatters';
import { Button } from '../common';

interface ComparisonModalProps {
  product?: Product | null;
  /** When provided, the modal renders the canonical comparison data
   *  returned by `GET /api/products/{id}/comparison`. */
  comparison?: ComparisonResult | null;
  supermarkets: Supermarket[];
  isOpen: boolean;
  loading?: boolean;
  onClose: () => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  product,
  comparison,
  supermarkets,
  isOpen,
  loading = false,
  onClose,
}) => {
  if (!isOpen) return null;

  // We render two slightly different layouts:
  //  - When the back-end returned a `ComparisonResult`, we use its
  //    `bestPrice` and `savings` figures (server-computed).
  //  - Otherwise we fall back to client-side min/max derivation.
  const useServer = comparison !== null && comparison !== undefined;
  const subject = comparison?.product ?? product ?? null;
  const prices: Price[] = useServer
    ? comparison!.prices
    : (product?.prices ?? []);
  const bestPrice: Price | null = useServer
    ? comparison!.bestPrice
    : prices.length > 0
      ? prices.reduce((min, p) => (p.price < min.price ? p : min), prices[0])
      : null;
  const highestPrice: Price | null = prices.length > 0
    ? prices.reduce((max, p) => (p.price > max.price ? p : max), prices[0])
    : null;
  const savings = useServer
    ? comparison!.savings
    : highestPrice && bestPrice
      ? highestPrice.price - bestPrice.price
      : 0;
  const savingsPercent = useServer
    ? comparison!.savingsPercent
    : highestPrice && bestPrice && highestPrice.price > 0
      ? ((highestPrice.price - bestPrice.price) / highestPrice.price) * 100
      : 0;

  if (!subject) {
    return null;
  }

  // Sort prices by supermarket name for consistent display
  const sortedPrices = [...prices].sort((a, b) => {
    const aName = supermarkets.find((s) => s.id === a.supermarketId)?.name || '';
    const bName = supermarkets.find((s) => s.id === b.supermarketId)?.name || '';
    return aName.localeCompare(bName);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">Price Comparison</h2>
              <p className="text-blue-100 mt-1">{subject.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {loading && (
            <div className="flex items-center gap-2 text-slate-500 mb-4">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Loading latest comparison from the server…</span>
            </div>
          )}

          {prices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="w-10 h-10 text-slate-300 mb-2" />
              <p className="text-slate-500">
                No prices available for this product yet.
              </p>
            </div>
          ) : (
            <>
              {/* Brand and Category */}
              <div className="mb-6 flex items-center gap-4 flex-wrap">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                  {subject.brand}
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                  {subject.category}
                </span>
                {useServer && (
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm">
                    Source: /api/products/{subject.id}/comparison
                  </span>
                )}
              </div>

              {/* Price Comparison Table */}
              <div className="space-y-3">
                {sortedPrices.map((price) => {
                  const supermarket = supermarkets.find((s) => s.id === price.supermarketId);
                  if (!supermarket) return null;

                  const isBestPrice =
                    bestPrice != null && price.supermarketId === bestPrice.supermarketId;
                  const rowSavings = bestPrice ? price.price - bestPrice.price : 0;
                  const rowSavingsPercent =
                    bestPrice && bestPrice.price > 0
                      ? (rowSavings / bestPrice.price) * 100
                      : 0;

                  return (
                    <div
                      key={price.supermarketId}
                      className={`
                        flex items-center justify-between p-4 rounded-xl border-2 transition-all
                        ${isBestPrice
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: supermarket.color }}
                        >
                          {supermarket.logo}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{supermarket.name}</p>
                          <p className="text-xs text-slate-500">
                            Updated {formatDate(price.lastUpdated)}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p
                          className={`text-2xl font-bold ${
                            isBestPrice ? 'text-emerald-600' : 'text-slate-800'
                          }`}
                        >
                          {formatPrice(price.price)}
                        </p>
                        {isBestPrice && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white text-xs font-medium rounded-full mt-1">
                            <Check className="w-3 h-3" />
                            Best Price
                          </span>
                        )}
                        {!isBestPrice && rowSavings > 0 && (
                          <span className="inline-flex items-center gap-1 text-sm text-amber-600 mt-1">
                            <TrendingDown className="w-4 h-4" />
                            Save {formatPrice(rowSavings)} ({rowSavingsPercent.toFixed(0)}%)
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Summary */}
              {bestPrice && highestPrice && (
                <div className="mt-6 p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <p className="text-sm text-slate-500">Best Price</p>
                      <p className="text-lg font-bold text-emerald-600">
                        {formatPrice(bestPrice.price)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Price Range</p>
                      <p className="text-lg font-semibold text-slate-700">
                        {formatPrice(Math.min(...prices.map((p) => p.price)))} -{' '}
                        {formatPrice(Math.max(...prices.map((p) => p.price)))}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Potential Savings</p>
                      <p className="text-lg font-bold text-amber-600">
                        {formatPrice(savings)} ({savingsPercent.toFixed(0)}%)
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
          <Button variant="outline" onClick={onClose} className="w-full">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
