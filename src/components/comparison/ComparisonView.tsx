import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Filter,
  Loader2,
  RefreshCcw,
  ShoppingBag,
  TrendingDown,
} from 'lucide-react';
import {
  comparisonService,
  BasketComparison,
  SupermarketBasketTotal,
} from '../../services/comparisonService';
import { Product, Supermarket, ComparisonResult } from '../../types';
import { formatPrice } from '../../utils/formatters';
import { Button } from '../common';

interface ComparisonViewProps {
  supermarkets: Supermarket[];
  onCompare: (product: Product) => void;
}

type SortKey = 'savings' | 'name';

/**
 * Full-comparison screen. Pulls the entire catalogue's best-price sheet
 * from `GET /api/comparison` and lets the user:
 *
 *  1. Filter by category
 *  2. Filter by supermarket set
 *  3. Sort by potential savings
 *  4. Tick products to send to a "smart basket" comparison
 *     (`POST /api/comparison/basket`) which shows the cheapest
 *     supermarket for the user's selected list.
 */
export const ComparisonView: React.FC<ComparisonViewProps> = ({ supermarkets, onCompare }) => {
  const [rows, setRows] = useState<ComparisonResult[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [category, setCategory] = useState<string>('');
  const [selectedSupermarkets, setSelectedSupermarkets] = useState<string[]>([]);
  const [keyword, setKeyword] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('savings');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Basket
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());
  const [basket, setBasket] = useState<BasketComparison | null>(null);
  const [basketLoading, setBasketLoading] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [data, cats] = await Promise.all([
        comparisonService.getFullComparison({
          keyword: keyword || undefined,
          category: category || undefined,
          supermarketIds: selectedSupermarkets.length > 0 ? selectedSupermarkets : undefined,
        }),
        comparisonService.getCategories(),
      ]);
      setRows(data);
      setCategories(cats);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load comparison data';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, selectedSupermarkets.join(',')]);

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    if (sortBy === 'savings') {
      copy.sort((a, b) => b.savings - a.savings);
    } else {
      copy.sort((a, b) => a.product.name.localeCompare(b.product.name));
    }
    return copy;
  }, [rows, sortBy]);

  const totalSavings = useMemo(
    () => rows.reduce((sum, r) => sum + r.savings, 0),
    [rows]
  );

  const toggleSupermarketFilter = (id: string) => {
    setSelectedSupermarkets((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );
  };

  const toggleProductInBasket = (productId: string) => {
    setSelectedProducts((current) => {
      const next = new Set(current);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  const runBasketComparison = async () => {
    if (selectedProducts.size === 0) return;
    setBasketLoading(true);
    setError(null);
    try {
      const result = await comparisonService.compareBasket(Array.from(selectedProducts));
      setBasket(result);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to compare basket';
      setError(message);
    } finally {
      setBasketLoading(false);
    }
  };

  return (
    <div>
      {/* Filter bar */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-700">Filter comparison</h3>
          <button
            onClick={loadAll}
            className="ml-auto inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
          >
            <RefreshCcw className="w-3 h-3" />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') loadAll();
            }}
            placeholder="Search keyword…"
            className="px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="savings">Sort by potential savings</option>
            <option value="name">Sort by name</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {supermarkets.map((s) => {
            const active = selectedSupermarkets.includes(s.id);
            return (
              <button
                key={s.id}
                onClick={() => toggleSupermarketFilter(s.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs transition-colors ${
                  active
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: s.color }}
                >
                  {s.logo}
                </span>
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4"
        >
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <span className="text-red-700 text-sm">{error}</span>
        </div>
      )}

      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard
          label="Products in view"
          value={String(rows.length)}
          hint="rows returned by /api/comparison"
        />
        <StatCard
          label="Total potential savings"
          value={formatPrice(totalSavings)}
          accent="emerald"
          icon={<TrendingDown className="w-4 h-4" />}
        />
        <StatCard
          label="Selected for basket"
          value={String(selectedProducts.size)}
          hint="click rows to build a basket"
        />
      </div>

      {/* Basket action bar */}
      <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 mb-4">
        <div className="text-sm text-blue-800">
          <ShoppingBag className="w-4 h-4 inline-block mr-1" />
          <strong>{selectedProducts.size}</strong> product
          {selectedProducts.size === 1 ? '' : 's'} selected — find the cheapest supermarket for
          your basket.
        </div>
        <Button
          onClick={runBasketComparison}
          disabled={selectedProducts.size === 0}
          loading={basketLoading}
        >
          Compare basket
        </Button>
      </div>

      {/* Basket result */}
      {basket && <BasketResult basket={basket} supermarkets={supermarkets} />}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Basket</th>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-right">Best Price</th>
                <th className="px-4 py-3 text-right">Worst Price</th>
                <th className="px-4 py-3 text-right">Savings</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500">
                    <Loader2 className="w-5 h-5 animate-spin inline-block mr-2" />
                    Loading comparison from /api/comparison…
                  </td>
                </tr>
              )}
              {!loading &&
                sortedRows.map((row) => {
                  const bestSupermarket = supermarkets.find(
                    (s) => s.id === row.bestPrice.supermarketId
                  );
                  const worstPrice = row.prices[row.prices.length - 1];
                  const isSelected = selectedProducts.has(row.product.id);
                  return (
                    <tr
                      key={row.product.id}
                      className={`border-t border-slate-100 hover:bg-slate-50 ${
                        isSelected ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleProductInBasket(row.product.id)}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                          aria-label={`Add ${row.product.name} to basket`}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-slate-800">{row.product.name}</p>
                          <p className="text-xs text-slate-500">{row.product.brand}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{row.product.category}</td>
                      <td className="px-4 py-3 text-right font-bold text-emerald-600">
                        {formatPrice(row.bestPrice.price)}
                        {bestSupermarket && (
                          <div className="text-xs text-slate-500 font-normal">
                            at {bestSupermarket.name}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">
                        {formatPrice(worstPrice.price)}
                      </td>
                      <td className="px-4 py-3 text-right text-amber-600 font-medium">
                        {formatPrice(row.savings)}{' '}
                        <span className="text-xs text-slate-500">
                          ({row.savingsPercent.toFixed(0)}%)
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button size="sm" variant="outline" onClick={() => onCompare(row.product)}>
                          Details
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              {!loading && sortedRows.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500">
                    No products match the current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{
  label: string;
  value: string;
  hint?: string;
  accent?: 'emerald';
  icon?: React.ReactNode;
}> = ({ label, value, hint, accent, icon }) => (
  <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
    <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide">
      {icon}
      {label}
    </div>
    <p
      className={`text-2xl font-bold mt-1 ${
        accent === 'emerald' ? 'text-emerald-600' : 'text-slate-800'
      }`}
    >
      {value}
    </p>
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
  </div>
);

const BasketResult: React.FC<{
  basket: BasketComparison;
  supermarkets: Supermarket[];
}> = ({ basket, supermarkets }) => {
  const sortedTotals: SupermarketBasketTotal[] = [...basket.supermarketTotals].sort(
    (a, b) => a.total - b.total
  );
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-4">
      <h3 className="font-semibold text-emerald-800 mb-2">
        Basket comparison ({basket.productCount} item{basket.productCount === 1 ? '' : 's'})
      </h3>
      {basket.cheapest && (
        <p className="text-sm text-emerald-700 mb-3">
          Cheapest basket:{' '}
          <strong>
            {supermarkets.find((s) => s.id === basket.cheapest?.supermarketId)?.name}
          </strong>{' '}
          at <strong>{formatPrice(basket.cheapest.total)}</strong>. You save{' '}
          <strong>{formatPrice(basket.savings)}</strong> ({basket.savingsPercent}%) versus the most
          expensive option.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sortedTotals.map((t, idx) => {
          const sm = supermarkets.find((s) => s.id === t.supermarketId);
          return (
            <div
              key={t.supermarketId}
              className={`p-3 rounded-lg border ${
                idx === 0
                  ? 'border-emerald-400 bg-white'
                  : 'border-slate-200 bg-white/70'
              }`}
            >
              <div className="flex items-center gap-2">
                {sm && (
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: sm.color }}
                  >
                    {sm.logo}
                  </span>
                )}
                <span className="font-semibold text-slate-800">
                  {sm?.name ?? t.supermarketId}
                </span>
                {idx === 0 ? (
                  <ArrowDown className="w-4 h-4 text-emerald-500 ml-auto" />
                ) : (
                  <ArrowUp className="w-4 h-4 text-slate-400 ml-auto" />
                )}
              </div>
              <p className="text-lg font-bold text-slate-800 mt-1">
                {formatPrice(t.total)}
              </p>
              <p className="text-xs text-slate-500">{t.itemCount} items covered</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComparisonView;
