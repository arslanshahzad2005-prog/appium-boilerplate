import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.dragdrop.waitForDisplayed();
        await appiumtest.dragdrop.click();
        await appiumtest.click.click();
        await appiumtest.click1.click();
        await driver.back();
    });
});