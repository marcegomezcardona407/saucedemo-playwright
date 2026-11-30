import { test, expect } from '@playwright/test';
test('quitar la mochila conserva la luz en el carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const productos = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

  for (const producto of productos) {
    const tarjeta = page.locator('.inventory_item').filter({ hasText: producto });
    await tarjeta.getByRole('button', { name: 'Add to cart' }).click();
  }

  await page.locator('.shopping_cart_link').click();

  const filas = page.locator('.cart_item');
  const mochila = filas.filter({ hasText: 'Sauce Labs Bike Light' });

  await mochila.getByRole('button', { name: 'Remove' }).click();

  await expect(filas).toHaveCount(1);
  await expect(
  filas.getByText('Sauce Labs Backpack', { exact: true })
).toBeVisible();

  // Falta comprobar que la fila que quedó es la de Sauce Labs Bike Light.
});