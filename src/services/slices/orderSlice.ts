import { orderBurgerApi, getOrderByNumberApi } from '@api';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { clearConstructor } from './constructorSlice';

import type { RootState } from '../store';
import type { TOrder } from '@utils-types';

type OrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  error: string | null;
  orderDetails: TOrder | null;
  detailsError: string | null;
};

const initialState: OrderState = {
  orderRequest: false,
  orderModalData: null,
  error: null,
  orderDetails: null,
  detailsError: null,
};

export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (ingredients: string[], { dispatch }) => {
    const data = await orderBurgerApi(ingredients);
    dispatch(clearConstructor());
    return data.order;
  }
);

export const getOrderByNumber = createAsyncThunk(
  'order/getOrderByNumber',
  async (number: number) => {
    const data = await getOrderByNumberApi(number);
    return data.orders[0];
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrder: (state) => {
      state.orderModalData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
        state.orderModalData = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.error.message ?? 'Ошибка оформления заказа';
      })
      .addCase(getOrderByNumber.pending, (state) => {
        state.orderDetails = null;
        state.detailsError = null;
      })
      .addCase(getOrderByNumber.fulfilled, (state, action) => {
        state.orderDetails = action.payload || null;

        if (!state.orderDetails) {
          state.detailsError = 'Заказ не найден';
        }
      })
      .addCase(getOrderByNumber.rejected, (state, action) => {
        state.detailsError = action.error.message ?? 'Ошибка загрузки заказа';
      });
  },
});

export const { clearOrder } = orderSlice.actions;

export const orderReducer = orderSlice.reducer;

export const selectOrderRequest = (state: RootState): boolean =>
  state.order.orderRequest;

export const selectOrderModalData = (state: RootState): TOrder | null =>
  state.order.orderModalData;

export const selectOrderError = (state: RootState): string | null => state.order.error;

export const selectOrderDetails = (state: RootState): TOrder | null =>
  state.order.orderDetails;

export const selectOrderDetailsError = (state: RootState): string | null =>
  state.order.detailsError;
