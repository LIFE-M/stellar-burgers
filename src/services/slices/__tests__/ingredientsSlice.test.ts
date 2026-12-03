import { describe, test, expect } from '@jest/globals';

import { ingredientsReducer, getIngredients } from '../ingredientsSlice';

import type { TIngredient } from '@utils-types';

const initialState = {
  ingredients: [],
  isLoading: false,
  error: null,
};

const ingredient: TIngredient = {
  _id: '1',
  name: 'Булка',
  type: 'bun',
  proteins: 10,
  fat: 10,
  carbohydrates: 10,
  calories: 100,
  price: 50,
  image: '',
  image_large: '',
  image_mobile: '',
};

describe('Редюсер ингредиентов', () => {
  test('Начальное состояние', () => {
    const state = ingredientsReducer(undefined, { type: 'UNKNOWN' });

    expect(state).toEqual(initialState);
  });

  test('Начало загрузки', () => {
    const state = ingredientsReducer(
      { ...initialState, error: { message: 'Старая ошибка' } },
      getIngredients.pending('1', undefined)
    );

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  test('Успешная загрузка', () => {
    const state = ingredientsReducer(
      { ...initialState, isLoading: true },
      getIngredients.fulfilled([ingredient], '1', undefined)
    );

    expect(state.isLoading).toBe(false);
    expect(state.ingredients).toEqual([ingredient]);
  });

  test('Ошибка загрузки', () => {
    const state = ingredientsReducer(
      { ...initialState, isLoading: true },
      getIngredients.rejected(new Error('Ошибка'), '1', undefined)
    );

    expect(state.isLoading).toBe(false);
    expect(state.error).toEqual(expect.objectContaining({ message: 'Ошибка' }));
  });
});
