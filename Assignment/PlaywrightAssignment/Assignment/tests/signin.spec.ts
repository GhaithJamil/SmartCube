import { expect, test } from '@playwright/test';
import { RegistrationPage } from '../util/regis';
import * as signin from '../util/signin';   // <-- key change

test('Register then signin with the same user', async ({ page }) => {
  const reg = new RegistrationPage(page);
  const sig = new signin.SignInPage(page);  // <-- instantiate via namespace

  const userId = `user_${Date.now()}`;
  const pass = 'password';
  const email = `u_${Date.now()}@example.com`;

  await reg.openLink();
  await reg.userRegisteration({
    userID: userId,
    newPassword: pass,
    repeatedPassword: pass,
    firstName: 'Ghaith',
    lastName: 'Jamil',
    emailField: email,
    phoneNumber: '0555555555',
    addressOne: 'Address 1',
    addressTwo: 'Address 2',
    cityField: 'Dubai',
    stateField: 'DXB',
    zipField: '00000',
    countryField: 'UAE',
  });
  await reg.clickSaveAccountInfo();

  await page.getByRole('link', { name: /sign in/i }).click();
  await sig.login(userId, pass);
  await expect(page.getByRole('link', { name: /sign out/i })).toBeVisible();
});
