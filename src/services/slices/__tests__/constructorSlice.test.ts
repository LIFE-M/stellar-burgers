import { describe, test, expect } from '@jest/globals';

import {
  constructorReducer,
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
} from '../constructorSlice';

import type { TConstructorIngredient, TConstructorState } from '@utils-types';

const initialState: TConstructorState = {
  bun: null,
  ingredients: [],
};

const bun: TConstructorIngredient = {
  id: '1',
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

const ingredient: TConstructorIngredient = {
  ...bun,
  id: '2',
  _id: '2',
  name: 'Котлета',
  type: 'main',
};

const secondIngredient: TConstructorIngredient = {
  ...ingredient,
  id: '3',
};

describe('Редюсер конструктора', () => {
  test('Начальное состояние', () => {
    const state = constructorReducer(undefined, { type: 'UNKNOWN' });

    expect(state).toEqual(initialState);
  });

  test('Добавление булки', () => {
    const state = constructorReducer(initialState, addIngredient(bun));

    expect(state.bun).toEqual(bun);
  });

  test('Замена булки', () => {
    const newBun = { ...bun, id: '4', _id: '4' };

    const state = constructorReducer({ ...initialState, bun }, addIngredient(newBun));

    expect(state.bun).toEqual(newBun);
  });

  test('Добавление начинки', () => {
    const state = constructorReducer(initialState, addIngredient(ingredient));

    expect(state.ingredients).toEqual([ingredient]);
  });

  test('Удаление начинки', () => {
    const state = constructorReducer(
      { bun, ingredients: [ingredient, secondIngredient] },
      removeIngredient(ingredient.id)
    );

    expect(state.ingredients).toEqual([secondIngredient]);
  });

  test('Перемещение начинки', () => {
    const state = constructorReducer(
      { bun, ingredients: [ingredient, secondIngredient] },
      moveIngredient({ from: 0, to: 1 })
    );

    expect(state.ingredients).toEqual([secondIngredient, ingredient]);
  });

  test('Перемещение за границы списка', () => {
    const state = constructorReducer(
      { bun, ingredients: [ingredient] },
      moveIngredient({ from: 0, to: 1 })
    );

    expect(state.ingredients).toEqual([ingredient]);
  });

  test('Очистка конструктора', () => {
    const state = constructorReducer(
      { bun, ingredients: [ingredient] },
      clearConstructor()
    );

    expect(state).toEqual(initialState);
  });
});
