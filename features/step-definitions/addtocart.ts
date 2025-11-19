import {When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

When(
    'user in inventory list page click add to cart button for {string} it will show amount 1 in cart icon', 
    async(itemName: string) => {
        const itemSelector = `android=new UiSelector().text("${itemName}")`;
        await $(itemSelector).waitForDisplayed({ timeout: 5000 });
        await $('android=new UiSelector().text("ADD TO CART").instance(0)').click();
        await expect($('~test-Cart').$('android.widget.TextView')).toHaveText('1');
    });

Then(
    "the item {string} will be added to the cart with price {float}",
    async(itemName: string, itemPrice: number) => {
        const itemSelector = `android=new UiSelector().text("${itemName}")`;
        const priceSelector = `android=new UiSelector().text("$${itemPrice.toFixed(2)}")`;

        await $('~test-Cart').click();
        await $(itemSelector).waitForDisplayed({ timeout: 5000 });
        await expect($('android=new UiSelector().text("1").instance(1)')).toHaveText('1');
        await expect($(itemSelector)).toBeDisplayed();
        await expect($(priceSelector)).toBeDisplayed();
    });

When(
    'user in inventory list page click add to cart button for {string} and {string} it will show amount 2 in cart icon',
    async(item1: string, item2: string) => {

        const items = [item1, item2];

        for (const item of items) {
            const productContainerXPath = `//android.view.ViewGroup[.//android.widget.TextView[@text="${item}"]]`;
            const addToCartButtonSelector = `${productContainerXPath}//*[@content-desc="test-ADD TO CART"]`;

            await $(addToCartButtonSelector).waitForDisplayed();
            await $(addToCartButtonSelector).click();
        }
        
        await expect($('~test-Cart').$('android.widget.TextView')).toHaveText('2');
    });
    
Then(
    "the items {string} and {string} will be added to the cart with prices {float} and {float}", 
    async(item1: string, item2: string, price1: number, price2: number) => {
        
        const cartItems = [
            { name: item1, price: price1, qtyInstance: 0 },
            { name: item2, price: price2, qtyInstance: 1 }
        ];

        await $('~test-Cart').click();

        for (const item of cartItems) {
            const itemNameSelector = `android=new UiSelector().text("${item.name}")`;
            const itemPriceSelector = `android=new UiSelector().text("$${item.price.toFixed(2)}")`;
            
            const itemQtySelector = `android=new UiSelector().text("1").instance(${item.qtyInstance})`;

            console.log(`Verifying: Name=${item.name}, Price=${itemPriceSelector}, Qty=${itemQtySelector}`);

            await $(itemNameSelector).waitForDisplayed();
            await expect($(itemNameSelector)).toBeDisplayed();
            await expect($(itemPriceSelector)).toBeDisplayed();
            await expect($(itemQtySelector)).toHaveText('1');
        }
    });

