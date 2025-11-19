import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

Given('user already login saucedemo', async () => {
    await $('//android.widget.ScrollView[@content-desc="test-Login"]/android.view.ViewGroup/android.widget.ImageView[1]').waitForDisplayed({ timeout: 10000 })
    await $('~test-Username').setValue('standard_user');
    await $('~test-Password').setValue('secret_sauce');
    await $('~test-LOGIN').click();
    await $('android=new UiSelector().text("PRODUCTS")').isDisplayed()
    await expect(await $('android=new UiSelector().text("PRODUCTS")')).toHaveText('PRODUCTS')
});

When('user in inventory list page click menu button and click logout button', async () => {
    await $('android=new UiSelector().className("android.widget.ImageView").instance(1)').click();
    await $('~test-LOGOUT').click();
});

Then('user will be redirected to login page', async () => {
    await $('~test-LOGIN').isDisplayed()
});

