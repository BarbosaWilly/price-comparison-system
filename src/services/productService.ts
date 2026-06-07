import { apiClient, ApiResponse, unwrap } from './apiClient';
import { Product, Supermarket, ComparisonResult } from '../types';

export interface SearchFilters {
  keyword?: string;
  supermarkets?: string[];
  sortBy?: 'lowest' | 'highest' | 'name';
  minPrice?: number;
  maxPrice?: number;
  category?: string;
}

/**
 * Real product service. Talks to ProductService through the API gateway.
 * Replaces the previous in-memory mock that lived in services/mockData.ts.
 */
export const productService = {
  /**
   * GET /api/products/search?keyword=...&supermarkets=...&sortBy=...
   *
   * Returns products with their full `prices[]` already attached. The
   * back-end handles the filtering & sorting; we just pass the query.
   */
  async searchProducts(filters: SearchFilters | string): Promise<Product[]> {
    // Normalize the input: when called with a bare string we treat it as
    // the search keyword. Otherwise we pass the structured filter object
    // through to axios, which serialises arrays as repeated query keys
    // (e.g. `?supermarkets=a&supermarkets=b`) — exactly what the back-end
    // expects for `[FromQuery] List<string> supermarkets`.
    const params: Record<string, unknown> =
      typeof filters === 'string' ? { keyword: filters } : { ...filters };

    const response = await apiClient.get<ApiResponse<Product[]>>('/api/products/search', {
      params,
      paramsSerializer: { indexes: null },
    });
    return unwrap(response.data);
  },

  async getProductById(id: string): Promise<Product> {
    const { data } = await apiClient.get<ApiResponse<Product>>(`/api/products/${id}`);
    return unwrap(data);
  },

  /**
   * Returns the full comparison payload: best price, all prices, savings,
   * savings percent. This is the canonical answer the front-end renders
   * in the ComparisonModal.
   */
  async getProductComparison(id: string): Promise<ComparisonResult> {
    const { data } = await apiClient.get<ApiResponse<ComparisonResult>>(
      `/api/products/${id}/comparison`
    );
    return unwrap(data);
  },

  async getAllProducts(): Promise<Product[]> {
    const { data } = await apiClient.get<ApiResponse<Product[]>>('/api/products');
    return unwrap(data);
  },

  async getAllSupermarkets(): Promise<Supermarket[]> {
    const { data } = await apiClient.get<ApiResponse<Supermarket[]>>('/api/supermarkets');
    return unwrap(data);
  },

  async getProductPrices(productId: string) {
    const { data } = await apiClient.get(`/api/prices/product/${productId}`);
    return unwrap(data);
  },
};

export const searchProducts = productService.searchProducts;
export const getProductByIdAsync = productService.getProductById;
export const getProductComparison = productService.getProductComparison;
export const getAllProducts = productService.getAllProducts;
export const getAllSupermarkets = productService.getAllSupermarkets;
