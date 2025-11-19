import {When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

When(
    'user in cart page click checkout button and fill in the checkout information with {string}, {string}, and {string} then click continue button and click finish button', 
    async(firstName: string, lastName: string, postalCode: string) => {
        await $('~test-CHECKOUT').click();
        await $('~test-First Name').setValue(firstName);
        await $('~test-Last Name').setValue(lastName);
        await $('~test-Zip/Postal Code').setValue(postalCode);
        await $('~test-CONTINUE').click();
        
        await driver.$(
            'android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("test-FINISH"))'
        );
        await $('~test-FINISH').click()
    });

Then(
    "user will be redirected to checkout complete page with message 'Thank you for your order!'",
    async() => {
        const completeMessageSelector = `android=new UiSelector().text("THANK YOU FOR YOU ORDER")`;

        // await $(completeMessageSelector).waitForDisplayed({ timeout: 10000 });
        await expect($(completeMessageSelector)).toHaveText('THANK YOU FOR YOU ORDER');
        await $('~test-BACK HOME').click();
        await $('android=new UiSelector().text("PRODUCTS")').isDisplayed()
        await expect(await $('android=new UiSelector().text("PRODUCTS")')).toHaveText('PRODUCTS')
    });