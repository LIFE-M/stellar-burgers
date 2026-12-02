import { getOrdersApi } from '@api';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { logoutUser } from './userSlice';

import type { RootState } from '../store';
import type { TOrder } from '@utils-types';

type ProfileOrdersState = {
  orders: TOrder[];
  isLoading: boolean;
  error: string | null;
  requestId: string | null;
};

const initialState: ProfileOrdersState = {
  orders: [],
  isLoading: false,
  error: null,
  requestId: null,
};

export const getProfileOrders = createAsyncThunk(
  'profileOrders/getProfileOrders',
  getOrdersApi
);

const profileOrdersSlice = createSlice({
  name: 'profileOrders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProfileOrders.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(getProfileOrders.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(getProfileOrders.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.isLoading = false;
        state.error = action.error.message ?? 'Ошибка загрузки заказов';
      })
      .addCase(logoutUser.fulfilled, () => initialState);
  },
});

export const profileOrdersReducer = profileOrdersSlice.reducer;

export const selectProfileOrders = (state: RootState): ProfileOrdersState =>
  state.profileOrders;
