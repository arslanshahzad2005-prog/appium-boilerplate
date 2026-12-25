import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.scaleimage.waitForDisplayed();
        await appiumtest.scaleimage.click();
        await browser.pause(3000);

        await driver.back();
    });
});