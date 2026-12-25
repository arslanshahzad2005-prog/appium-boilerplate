import appiutmtest1 from "../screenobjects/appiutmtest1.js";

describe('test appium app', () => {
    it('open app', async () => {
        await appiutmtest1.touchme.click();
        await appiutmtest1.touch.click();
        await appiutmtest1.rerset.click();
        await browser.pause(3000);
        await driver.back();
    })
})