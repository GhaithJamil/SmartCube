import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../util/regis';


test('User registration test', async ({ page }) => {
  const reg = new RegistrationPage(page);
  // navigate to the registration form
  await reg.openLink()
  await reg.userRegisteration({
    userID: `user_${Date.now()}`,newPassword:'password',repeatedPassword:'password',firstName:'Ghaith',lastName:'Jamil',emailField:`ghaith_${Date.now()}@example.com`,phoneNumber:'0555555555',addressOne:'Silicon',addressTwo:'Silicon',cityField:'Dubai',stateField:'UAE',zipField:'0000',countryField:'UAE'
  })
  await reg.clickSaveAccountInfo()
  await reg.expectSignIn()

});
