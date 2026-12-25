import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.alertdialouge.waitForDisplayed();
        await appiumtest.alertdialouge.click();

        await appiumtest.ok.click();

    });
});