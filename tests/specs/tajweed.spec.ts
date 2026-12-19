import tajweed from "../screenobjects/tajweed.js";

describe("test tajweed app",()=>{
    it('open app',async()=>{
        await browser.pause(3000);
        await tajweed.tajweed.waitForDisplayed();
        await tajweed.tajweed.click();
        await browser.pause(3000);
        await tajweed.taruf.click();
        await browser.pause(4000);
        await tajweed.zoomin.click();
        await tajweed.zoomin.click();
        await tajweed.zoomout.click();
        await tajweed.zoomout.click();
        await browser.pause(2000);
        await driver.back();
    })
})