import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {

        await appiumtest.dragdrop.waitForDisplayed();
        await appiumtest.dragdrop.click();

        await appiumtest.start.waitForDisplayed();
        await appiumtest.end.waitForDisplayed();

     await driver.execute('mobile: dragGesture', {
    startX: Math.round((await appiumtest.start.getLocation()).x + (await appiumtest.start.getSize()).width / 2),
    startY: Math.round((await appiumtest.start.getLocation()).y + (await appiumtest.start.getSize()).height / 2),

    endX: Math.round((await appiumtest.end.getLocation()).x + (await appiumtest.end.getSize()).width / 2),
    endY: Math.round((await appiumtest.end.getLocation()).y + (await appiumtest.end.getSize()).height / 2)
});

        await browser.pause(2000);
       await driver.back();
    });
});