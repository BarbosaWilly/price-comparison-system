import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { ComparisonState, ComparisonResult, Product } from '../../types';
import { getProductComparison } from '../../services/productService';
import { ApiError } from '../../services/apiClient';

const initialState: ComparisonState = {
  isModalOpen: false,
  comparisonData: null,
  selectedSupermarkets: [],
  loading: false,
  error: null,
};

/**
 * Fetches the canonical comparison for a product from the back-end.
 * On success the modal gets the exact payload returned by
 * `GET /api/products/{id}/comparison` (best price, savings, etc.).
 */
export const loadProductComparisonAsync = createAsyncThunk<
  ComparisonResult,
  string,
  { rejectValue: string }
>('comparison/loadForProduct', async (id, { rejectWithValue }) => {
  try {
    return await getProductComparison(id);
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Failed to load comparison');
  }
});

const comparisonSlice = createSlice({
  name: 'comparison',
  initialState,
  reducers: {
    openComparison: (
      state,
      action: PayloadAction<{ data?: ComparisonResult; product?: Product; supermarkets?: string[] }>
    ) => {
      state.isModalOpen = true;
      if (action.payload.data) state.comparisonData = action.payload.data;
      if (action.payload.supermarkets)
        state.selectedSupermarkets = action.payload.supermarkets;
    },
    closeComparison: (state) => {
      state.isModalOpen = false;
      state.comparisonData = null;
      state.selectedSupermarkets = [];
      state.error = null;
    },
    setComparisonData: (state, action: PayloadAction<ComparisonResult>) => {
      state.comparisonData = action.payload;
    },
    toggleComparisonSupermarket: (state, action: PayloadAction<string>) => {
      const index = state.selectedSupermarkets.indexOf(action.payload);
      if (index === -1) {
        state.selectedSupermarkets.push(action.payload);
      } else {
        state.selectedSupermarkets.splice(index, 1);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProductComparisonAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadProductComparisonAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.comparisonData = action.payload;
      })
      .addCase(loadProductComparisonAsync.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) ?? action.error.message ?? 'Failed to load comparison';
      });
  },
});

export const {
  openComparison,
  closeComparison,
  setComparisonData,
  toggleComparisonSupermarket,
} = comparisonSlice.actions;
export default comparisonSlice.reducer;
