import qurantest from "../screenobjects/qurantest.js";

describe('testing holy quran app',()=>{
    it('open holy qurran app ',async()=>{
        await browser.pause(8000);
        await qurantest.start.waitForDisplayed();
        await qurantest.start.click();
        await browser.pause(3000);
    });
});