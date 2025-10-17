import { Page, expect } from '@playwright/test';

export class CatalogPage {
  constructor(private page: Page) {}

//   async openHome() {
//     await this.page.goto('https://petstore.octoperf.com/');
//     await expect(this.page.getByRole('link', { name: /fish|dogs|reptiles|cats|birds/i })).toBeVisible();
//   }

  async addAnyItemToCart() {
  await Promise.all([
    this.page.waitForURL(/viewCategory.*FISH/i),
    this.page.locator('a[href*="categoryId=FISH"]').first().click(),
  ]);
  await this.page.locator('a[href*="productId=FI-SW-01"]').click();
  await this.page.locator('a.Button', { hasText: 'Add to Cart' }).first().click();
}


  async expectInCart() {
  await expect(this.page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
  await expect(this.page.getByRole('link', { name: 'EST-1' })).toBeVisible();
  await expect(this.page.getByRole('link', { name: /proceed to checkout/i })).toBeVisible();
}

}
