
import appiutmtest1 from "../screenobjects/appiutmtest1.js";
describe('test appium practice app', () => {
    it('open practice app', async () => {
        await browser.pause(3000);
        await appiutmtest1.counter.waitForDisplayed();
        await appiutmtest1.counter.click();
        await browser.pause(2000);

        await appiutmtest1.increment.waitForDisplayed();
        for (let i = 1; i <= 5; i++) {
            await appiutmtest1.increment.click();

        }
        await appiutmtest1.decrement.waitForDisplayed();
        for (let i = 1; i <= 3; i++) {
            await appiutmtest1.decrement.click();
        }
        await appiutmtest1.reset.waitForDisplayed();
        await appiutmtest1.reset.click();
        await driver.back();
    })
});