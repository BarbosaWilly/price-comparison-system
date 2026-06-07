import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { SearchState, Product, SearchFilters } from '../../types';
import {
  searchProducts,
  getProductByIdAsync,
  getProductComparison,
  SearchFilters as ServiceFilters,
} from '../../services/productService';
import { ApiError } from '../../services/apiClient';

const initialState: SearchState = {
  results: [],
  selectedProduct: null,
  loading: false,
  error: null,
  filters: {
    supermarkets: [],
    sortBy: 'lowest',
  },
};

export const searchProductsAsync = createAsyncThunk<
  Product[],
  { keyword?: string; filters?: ServiceFilters | SearchFilters } | string,
  { rejectValue: string }
>('products/search', async (arg, { rejectWithValue }) => {
  try {
    if (typeof arg === 'string') {
      return await searchProducts(arg);
    }
    if (arg.filters) {
      return await searchProducts(arg.filters as ServiceFilters);
    }
    return await searchProducts(arg.keyword ?? '');
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Failed to search products');
  }
});

export const getProductByIdAsyncThunk = createAsyncThunk<
  Product,
  string,
  { rejectValue: string }
>('products/getById', async (id, { rejectWithValue }) => {
  try {
    return await getProductByIdAsync(id);
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Failed to load product');
  }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearResults: (state) => {
      state.results = [];
      state.selectedProduct = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchProductsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchProductsAsync.fulfilled, (state, action) => {
        state.results = action.payload;
        state.loading = false;
      })
      .addCase(searchProductsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? action.error.message ?? 'Search failed';
      })
      .addCase(getProductByIdAsyncThunk.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      });
  },
});

export const { setSelectedProduct, setFilters, clearResults, clearError } = productsSlice.actions;
export default productsSlice.reducer;
