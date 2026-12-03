import { test, expect } from '@playwright/test';

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.routeFromHAR('tests/hars/ingredients.har', {
      url: '**/api/**'
    });

    await page.goto('/');
  });

  test('Добавление булки', async ({ page }) => {
    const bun = page.getByRole('listitem').filter({
      hasText: 'Краторная булка'
    });

    await bun.getByRole('button', { name: 'Добавить' }).click();

    await expect(
      page.getByText('Краторная булка N-200i (верх)')
    ).toBeVisible();

    await expect(
      page.getByText('Краторная булка N-200i (низ)')
    ).toBeVisible();
  });

  test('Добавление начинки', async ({ page }) => {
    const ingredient = page.getByRole('listitem').filter({
      hasText: 'Говяжий метеорит'
    });

    await ingredient.getByRole('button', { name: 'Добавить' }).click();

    const constructor = page.locator('section').filter({
      has: page.getByRole('button', { name: 'Оформить заказ' })
    });

    await expect(constructor.getByText('Говяжий метеорит')).toBeVisible();
  });

  test('Открытие и закрытие модального окна', async ({ page }) => {
    const modal = page.locator('#modals');

    await expect(modal.getByText('Детали ингредиента')).not.toBeVisible();

    await page.getByRole('link', { name: 'Краторная булка' }).click();

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await expect(modal.getByText('Краторная булка N-200i')).toBeVisible();

    await modal.getByRole('button', { name: 'Закрыть' }).click();

    await expect(modal.getByText('Детали ингредиента')).not.toBeVisible();
  });
  
  test('Закрытие окна по клику на фон', async ({ page }) => {
    await page.getByRole('link', { name: 'Краторная булка' }).click();

    const modal = page.locator('#modals');

    await expect(modal.getByText('Детали ингредиента')).toBeVisible();

    await page.getByTestId('overlay').click({
      position: { x: 10, y: 10 }
    });

    await expect(modal.getByText('Детали ингредиента')).not.toBeVisible();
  });

  test('Оформление заказа', async ({ page }) => {
    await page.routeFromHAR('tests/hars/order.har', {
      url: '**/api/**',
      notFound: 'fallback'
    });

    await page.addInitScript(() => {
      localStorage.setItem('refreshToken', 'test-refresh-token');
      document.cookie = 'accessToken=test-access-token; path=/';
    });

    await page.reload();

    await expect(page.getByRole('link', { name: 'LIFE' })).toBeVisible();

    const bun = page.getByRole('listitem').filter({
      hasText: 'Краторная булка'
    });

    await bun.getByRole('button', { name: 'Добавить' }).click();

    const ingredient = page.getByRole('listitem').filter({
      hasText: 'Говяжий метеорит'
    });

    await ingredient.getByRole('button', { name: 'Добавить' }).click();

    await page.getByRole('button', { name: 'Оформить заказ' }).click();

    const modal = page.locator('#modals');

    await expect(modal.getByText('56767', { exact: true })).toBeVisible();

    await expect(page.getByText('Выберите булки')).toHaveCount(2);
    await expect(page.getByText('Выберите начинку')).toBeVisible();

    await modal.getByRole('button', { name: 'Закрыть' }).click();

    await expect(modal.getByText('56767')).not.toBeVisible();
  });
});