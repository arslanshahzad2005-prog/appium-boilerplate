import appiutmtest1 from "../screenobjects/appiutmtest1.js";

describe('test appium app', () => {
    it('open app', async () => {
        await appiutmtest1.gesturedemo.waitForDisplayed();
        await appiutmtest1.gesturedemo.click();
        await browser.pause(3000);

        await appiutmtest1.tap.click();
        await appiutmtest1.swipe.click();
    })
})