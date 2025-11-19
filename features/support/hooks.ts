import { Before, After } from '@cucumber/cucumber';

Before(async () => {
    await driver.activateApp('com.swaglabsmobileapp');
});

After(async () => {
    // optional: close app after scenario
    await driver.terminateApp('com.swaglabsmobileapp');
});
