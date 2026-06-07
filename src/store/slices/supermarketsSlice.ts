import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { SupermarketsState, Supermarket } from '../../types';
import { getAllSupermarkets } from '../../services/productService';
import { ApiError } from '../../services/apiClient';

const initialState: SupermarketsState = {
  list: [
    { id: 'walmart', name: 'Walmart', logo: 'W', color: '#0071CE' },
    { id: 'target', name: 'Target', logo: 'T', color: '#CC0000' },
    { id: 'kroger', name: 'Kroger', logo: 'K', color: '#0066B2' },
    { id: 'costco', name: 'Costco', logo: 'C', color: '#E31837' },
    { id: 'wholefoods', name: 'Whole Foods', logo: 'WF', color: '#198038' },
  ],
  selected: [],
  loading: false,
};

/**
 * Loads the supermarket catalogue from `GET /api/supermarkets` and
 * replaces the seed list. The seed list is still used as a fallback so
 * the UI shows something while the request is in flight.
 */
export const fetchSupermarketsAsync = createAsyncThunk<
  Supermarket[],
  void,
  { rejectValue: string }
>('supermarkets/fetch', async (_, { rejectWithValue }) => {
  try {
    return await getAllSupermarkets();
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Failed to load supermarkets');
  }
});

const supermarketsSlice = createSlice({
  name: 'supermarkets',
  initialState,
  reducers: {
    toggleSupermarket: (state, action: PayloadAction<string>) => {
      const index = state.selected.indexOf(action.payload);
      if (index === -1) {
        state.selected.push(action.payload);
      } else {
        state.selected.splice(index, 1);
      }
    },
    selectAllSupermarkets: (state) => {
      state.selected = state.list.map((s) => s.id);
    },
    clearSupermarkets: (state) => {
      state.selected = [];
    },
    setSupermarkets: (state, action: PayloadAction<Supermarket[]>) => {
      state.list = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSupermarketsAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSupermarketsAsync.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.length > 0) {
          state.list = action.payload;
        }
      })
      .addCase(fetchSupermarketsAsync.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { toggleSupermarket, selectAllSupermarkets, clearSupermarkets, setSupermarkets } =
  supermarketsSlice.actions;
export default supermarketsSlice.reducer;
