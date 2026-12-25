import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.webview.waitForDisplayed();
        await appiumtest.webview.click();
        await appiumtest.click2.setValue('arslan.shahzad2005@gmail.com');
        await appiumtest.go.click();
        await appiumtest.clear1.click();
        await browser.pause(3000);
        await driver.back();
    });
});