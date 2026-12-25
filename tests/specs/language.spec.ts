import appiutmtest1 from "../screenobjects/appiutmtest1.js";


describe('test appium app', () => {
    it('open app', async () => {
        await appiutmtest1.language.click();
        await appiutmtest1.select.click();
        await appiutmtest1.submit.click();
        await appiutmtest1.clear.click();
        await driver.back();
    })
})