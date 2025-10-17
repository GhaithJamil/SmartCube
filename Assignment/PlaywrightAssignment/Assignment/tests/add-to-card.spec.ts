import { test } from '@playwright/test';
import { SignInPage } from '../util/signin';
import { CatalogPage } from '../util/addcard';

test('Add any item to cart', async ({ page }) => {
  const sign = new SignInPage(page);
  const catalog = new CatalogPage(page);

  // Use your registered creds. EITHER set env vars or hardcode for now.
  const user = process.env.USER_ID ?? 'yourUser';
  const pass = process.env.USER_PASS ?? 'password';

  await sign.openLink();
  await sign.login(user, pass);
  await catalog.addAnyItemToCart();
  await catalog.expectInCart();
});
