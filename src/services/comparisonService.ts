import { apiClient, ApiResponse, unwrap } from './apiClient';
import { ComparisonResult } from '../types';

export interface SupermarketBasketTotal {
  supermarketId: string;
  total: number;
  itemCount: number;
}

export interface BasketComparison {
  productCount: number;
  supermarketTotals: SupermarketBasketTotal[];
  cheapest: SupermarketBasketTotal | null;
  savings: number;
  savingsPercent: number;
}

/**
 * High-level comparison service that talks to the new `/api/comparison`
 * endpoints on ProductService. Useful for screens that want the full
 * comparison sheet in one round trip (no per-product round trips).
 */
export const comparisonService = {
  /**
   * Returns one comparison row per product, with the best price, savings,
   * and savings % already computed. Optional keyword/category/supermarket
   * filters are passed through to the back-end.
   */
  async getFullComparison(filters?: {
    keyword?: string;
    category?: string;
    supermarketIds?: string[];
  }): Promise<ComparisonResult[]> {
    const response = await apiClient.get<ApiResponse<ComparisonResult[]>>(
      '/api/comparison',
      {
        params: filters as Record<string, unknown> | undefined,
        paramsSerializer: { indexes: null },
      }
    );
    return unwrap(response.data);
  },

  async getCategories(): Promise<string[]> {
    const { data } = await apiClient.get<ApiResponse<string[]>>(
      '/api/comparison/categories'
    );
    return unwrap(data);
  },

  /**
   * Smart-basket: which supermarket would be cheapest for a list of
   * product IDs? Returns the per-supermarket totals + savings.
   */
  async compareBasket(productIds: string[]): Promise<BasketComparison> {
    const { data } = await apiClient.post<ApiResponse<BasketComparison>>(
      '/api/comparison/basket',
      { productIds }
    );
    return unwrap(data);
  },
};

export const getFullComparison = comparisonService.getFullComparison;
export const getComparisonCategories = comparisonService.getCategories;
export const compareBasket = comparisonService.compareBasket;
