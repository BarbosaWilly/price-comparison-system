import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';
import { authService, LoginRequest, RegisterRequest } from '../../services/authService';
import { ApiError } from '../../services/apiClient';

const initialState: AuthState = {
  isAuthenticated: Boolean(authService.getStoredToken()),
  user: authService.getStoredUser(),
  loading: false,
  error: null,
};

/**
 * Real login thunk — hits the back-end and stores the JWT in localStorage.
 * On success the auth slice flips `isAuthenticated` to true; on failure
 * it keeps the previous state and exposes a `state.auth.error` string
 * the LoginCard can render.
 */
export const loginAsync = createAsyncThunk<
  User,
  LoginRequest,
  { rejectValue: string }
>('auth/login', async (creds, { rejectWithValue }) => {
  try {
    const response = await authService.login(creds);
    return response.user;
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Unable to sign in — please try again.');
  }
});

export const registerAsync = createAsyncThunk<
  User,
  RegisterRequest,
  { rejectValue: string }
>('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const response = await authService.register(payload);
    return response.user;
  } catch (err) {
    if (err instanceof ApiError) return rejectWithValue(err.message);
    return rejectWithValue('Unable to register — please try again.');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.loading = false;
      state.error = null;
      authService.logout();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? action.error.message ?? 'Login failed';
      })
      .addCase(registerAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsync.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) ?? action.error.message ?? 'Registration failed';
      });
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, clearAuthError } =
  authSlice.actions;
export default authSlice.reducer;
