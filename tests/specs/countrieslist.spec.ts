
import appiutmtest1 from "../screenobjects/appiutmtest1.js";
describe('test appium app', () => {
    it('open app', async () => {
        await appiutmtest1.countrylist.waitForDisplayed();
        await appiutmtest1.countrylist.click();
        await appiutmtest1.afghanistan.waitForDisplayed();
        await appiutmtest1.afghanistan.click();
        await driver.back();
        await appiutmtest1.albania.click();
        await driver.back();
        await appiutmtest1.american.click();
        await driver.back();
        await browser.pause(3000);
        await driver.back();
    })
})