import { Page, expect } from '@playwright/test';

export class RegistrationPage {
    constructor(private page: Page) { }

    private get userID() {
        return this.page.locator('[name="username"]');
    }

    private get newPassword() {
        return this.page.locator('[name="password"]');
    }

    private get repeatedPassword() {
        return this.page.locator('[name="repeatedPassword"]');
    }

    private get firstName() {
        return this.page.locator('[name="account.firstName"]');
    }

    private get lastName() {
        return this.page.locator('[name="account.lastName"]');
    }

    private get emailField() {
        return this.page.locator('[name="account.email"]')
    }

    private get phoneNumber() {
        return this.page.locator('[name="account.phone"]');
    }

    private get addressOne() {
        return this.page.locator('[name="account.address1"]');
    }

    private get addressTwo() {
        return this.page.locator('[name="account.address2"]');
    }

    private get cityField() {
        return this.page.locator('[name="account.city"]');
    }

    private get stateField() {
        return this.page.locator('[name="account.state"]');
    }

    private get zipField() {
        return this.page.locator('[name="account.zip"]');
    }

    private get countryField() {
        return this.page.locator('[name="account.country"]');
    }

    private get saveAccountInformationBtn() {
        return this.page.locator('[name="newAccount"]')
    }


    async openLink() {
        await this.page.goto('https://petstore.octoperf.com/actions/Account.action?newAccountForm=')
        await expect(this.saveAccountInformationBtn).toBeVisible()
    }
    
    async clickSaveAccountInfo(){
        await this.saveAccountInformationBtn.click()
    }

    async userRegisteration(data: {
        userID: string, newPassword: string, repeatedPassword: string, firstName: string, lastName: string, emailField: string, phoneNumber: string, addressOne: string, addressTwo: string,
        cityField: string, stateField: string, zipField: string, countryField: string;
    }) {
        await this.userID.fill(data.userID)
        await this.newPassword.fill(data.newPassword)
        await this.repeatedPassword.fill(data.repeatedPassword)
        await this.firstName.fill(data.firstName)
        await this.lastName.fill(data.lastName)
        await this.emailField.fill(data.emailField)
        await this.phoneNumber.fill(data.phoneNumber)
        await this.addressOne.fill(data.addressOne)
        await this.addressTwo.fill(data.addressTwo)
        await this.cityField.fill(data.cityField)
        await this.stateField.fill(data.stateField)
        await this.zipField.fill(data.zipField)
        await this.countryField.fill(data.countryField)
    }

    async expectSignIn(){
        await expect(this.page.getByRole('link', { name: 'Sign In' })).toBeVisible()
    }

}


