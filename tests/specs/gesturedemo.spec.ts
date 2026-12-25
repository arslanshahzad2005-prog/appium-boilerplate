
import appiutmtest1 from "../screenobjects/appiutmtest1.js";

describe('test appium app', () => {
    it('open app', async () => {

        await appiutmtest1.gesturedemo.waitForDisplayed();
        await appiutmtest1.gesturedemo.click();
        await browser.pause(3000);

        // Tap
        await appiutmtest1.tap.click();
        await browser.pause(1000);

        // Double Tap
        await appiutmtest1.doubletap.click();
        await browser.pause(1000);

        // Long Tap
        await appiutmtest1.longtap.click();
        await browser.pause(1000);

        // Swipe
        await appiutmtest1.swipe.waitForDisplayed();

        await driver.execute('mobile: swipeGesture', {
            elementId: await appiutmtest1.swipe.elementId,
            direction: 'left',
            percent: 0.75
        });

        await browser.pause(2000);

        await driver.back();
    })
});
