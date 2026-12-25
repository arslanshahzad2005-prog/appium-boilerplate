import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.animation.waitForDisplayed();
        await appiumtest.animation.click();
        await browser.pause(3000);
        await appiumtest.fadeout.click();
        await browser.pause(3000);
        await appiumtest.slidemessage.click();
        await browser.pause(3000);
        await driver.back();
    });
});