import { test, expect } from '@playwright/test';

test('el carrito muestra tres productos con cantidad uno', async ({ page }) => {
  const productos = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
  ];

  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Agrega cada producto desde su tarjeta en el catálogo.
  for (const producto of productos) {
    const tarjeta = page.locator('.inventory_item').filter({ hasText: producto });
    await tarjeta.getByRole('button', { name: 'Add to cart' }).click();
  }

  await page.locator('.shopping_cart_link').click();

  // Comprueba que el carrito contiene los tres productos.
  const filas = page.locator('.cart_item');
  await expect(filas).toHaveCount(productos.length);

  for (const producto of productos) {
    const fila = filas.filter({ hasText: producto });
    await expect(fila.locator('.cart_quantity')).toHaveText('1');
  }
});