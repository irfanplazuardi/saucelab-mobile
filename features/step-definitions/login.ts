import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

Given('user visit saucelabe', async () => {
    await $('//android.widget.ScrollView[@content-desc="test-Login"]/android.view.ViewGroup/android.widget.ImageView[1]').waitForDisplayed({ timeout: 10000 })
});

When('I enter username {string} and password {string}', async (username: string, password: string) => {
    await $('~test-Username').setValue(username);
    await $('~test-Password').setValue(password);
    await $('~test-LOGIN').click();
});

Then('I should be redirected to the inventory page', async () => {
    await $('android=new UiSelector().text("PRODUCTS")').isDisplayed()
    await expect(await $('android=new UiSelector().text("PRODUCTS")')).toHaveText('PRODUCTS')
});

Then("I should see an error message {string}", async (message: string) => {
    await expect(await $(`android=new UiSelector().text("${message}")`)).toHaveText(message);
});

