import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await appiumtest.bank.click();
        //login
        await appiumtest.username.setValue('practice');
        await appiumtest.password.setValue('practice');
        await appiumtest.login.click();
        //paement
        await appiumtest.makepayement.click();
        await appiumtest.phone.setValue('03187750683');
        await appiumtest.phone.setValue('03187750683');
        await appiumtest.name.setValue('waleed');
        await appiumtest.amount.setValue('300');
        await appiumtest.countrymoney.setValue('spain');
        await appiumtest.sendpayement.click();
        await appiumtest.yes.click();
        //expense report
        await appiumtest.expensereport.click();
        await appiumtest.add.click();
        await appiumtest.back1.click();
        await appiumtest.logout.click();
        await browser.pause(3000);
        await driver.back();
    });
});