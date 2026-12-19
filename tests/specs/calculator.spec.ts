import calculatortest from "../screenobjects/calculatortest.js";

describe('testing calculator app',()=>{
    it('open app',async()=>{
        await browser.pause(4000);
        await calculatortest.click.click();
        await calculatortest.two.click();
        await calculatortest.add.click();
        await calculatortest.six.click();
        await calculatortest.multiply.click();
        await calculatortest.five.click();
        await calculatortest.equal.click();
        await browser.pause(4000);
        await calculatortest.moreoption.click();
        await calculatortest.clearhistory.click();
        await calculatortest.clear.click();
        await browser.pause(4000);
        await calculatortest.bracket.click();
        await calculatortest.four.click();
        await calculatortest.add1.click();
        await calculatortest.four1.click();
        await calculatortest.closebracket.click();
        await calculatortest.divide.click();
        await calculatortest.two1.click();
        await browser.pause(4000);


    })
})