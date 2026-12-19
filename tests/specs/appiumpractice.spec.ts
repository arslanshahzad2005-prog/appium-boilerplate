import appiumtest from "../screenobjects/appiumtest.js";

describe('test appium practice app', () => {
    it('open practice app', async () => {
        await browser.pause(3000);
               //counter
        await appiumtest.counter.waitForDisplayed();
        await appiumtest.counter.click();
        await browser.pause(2000);

        await appiumtest.increment.waitForDisplayed();
        for(let i=1;i<=5;i++){
          await appiumtest.increment.click();  
            
        }
       
           await appiumtest.decrement.waitForDisplayed();
                   await appiumtest.decrement.click();   
                      await appiumtest.decrement.click();     
                         await appiumtest.decrement.click();   
                            await appiumtest.decrement.click();   
                               await appiumtest.decrement.click();   
                                  await appiumtest.decrement.click();   
        await appiumtest.reset.waitForDisplayed();
        await appiumtest.reset.click();   
        await driver.back();
                        //scale image
          await appiumtest.scaleimage.waitForDisplayed();
          await appiumtest.scaleimage.click();    
          await browser.pause(3000); 
          
          await driver.back();
          //echo message
          await appiumtest.echomessage.waitForDisplayed();
          await appiumtest.echomessage.click();
          await appiumtest.typesome.setValue('hello');
          await appiumtest.ok1.click();
          await appiumtest.echoname.click();
          await appiumtest.back.click();
                  //    drag drop
        await appiumtest.dragdrop.waitForDisplayed();
        await appiumtest.dragdrop.click();
        await appiumtest.click.click();
        await appiumtest.click1.click();
        await driver.back();   
        //languages
                await appiumtest.language.click();
                await appiumtest.select.click();
                await appiumtest.submit.click();
                await appiumtest.clear.click();
                await driver.back();
               // dialouges
                // await appiumtest.alertdialouge.waitForDisplayed();
                // await appiumtest.alertdialouge.click();

                // await appiumtest.ok.click();   

             
               // dialouges
                await appiumtest.alertdialouge.waitForDisplayed();
                await appiumtest.alertdialouge.click();

                await appiumtest.ok.click();   

               // country lists
                await appiumtest.countrylist.waitForDisplayed();
                await appiumtest.countrylist.click();
                await appiumtest.afghanistan.waitForDisplayed();
                await appiumtest.afghanistan.click();
                await driver.back();
                await appiumtest.albania.click();
                await driver.back();
                await appiumtest.american.click();
                await driver.back();
                await browser.pause(3000);
                await driver.back();

                
                //webview
                 await appiumtest.webview.waitForDisplayed();
                await appiumtest.webview.click();
                await appiumtest.click2.setValue('arslan.shahzad2005@gmail.com');
                await appiumtest.go.click();
                await appiumtest.clear1.click();
                await browser.pause(3000);
                await driver.back();
                //gesture demo
        await appiumtest.gesturedemo.waitForDisplayed();
        await appiumtest.gesturedemo.click();
        await browser.pause(3000);

        await appiumtest.tap.click();
        await appiumtest.swipe.click();
        // await browser.pause(3000);
        await driver.back();
        //         //animation
                 await appiumtest.animation.waitForDisplayed();
                await appiumtest.animation.click();
                  await browser.pause(3000);
                 await appiumtest.fadeout.click();
                   await browser.pause(3000);
                  await appiumtest.slidemessage.click(); 
                    await browser.pause(3000);
                  // await appiumtest.repeatanimation.click();
                  //   await browser.pause(1000);
                  //  await appiumtest.activity.click();
                  //    await browser.pause(3000);
                     await driver.back();
                    // touchme

                  await appiumtest.touchme.click();
                  await appiumtest.touch.click();
                  await appiumtest.rerset.click();
                     await browser.pause(3000);
                     await driver.back();
        // //expand bank
                    await appiumtest.bank.click();
                    await appiumtest.username.setValue('practice');
                    await appiumtest.password.setValue('practice');
                  await appiumtest.login.click();
                 await appiumtest.makepayement.click();
                 await appiumtest.phone.setValue('03187750683');
                     await appiumtest.phone.setValue('03187750683');   
                      await appiumtest.name.setValue('waleed'); 
                         await appiumtest.amount.setValue('300');
                             await appiumtest.countrymoney.setValue('spain');
                             await appiumtest.sendpayement.click();
                             await appiumtest.yes.click();
                              await appiumtest.expensereport.click();
                              await appiumtest.add.click();
                              await appiumtest.back1.click();
                              await appiumtest.logout.click();
                     await browser.pause(3000);
                     await driver.back();

                await driver.back();

                
                //webview
                 await appiumtest.webview.waitForDisplayed();
                await appiumtest.webview.click();
                await appiumtest.click2.setValue('arslan.shahzad2005@gmail.com');
                await appiumtest.go.click();
                await appiumtest.clear1.click();
                await browser.pause(3000);
                await driver.back();
                //gesture demo
        await appiumtest.gesturedemo.waitForDisplayed();
        await appiumtest.gesturedemo.click();
        await browser.pause(3000);

        await appiumtest.tap.click();
        await appiumtest.doubletap.click();
        await appiumtest.doubletap.click();
         await browser.pause(3000);
         await appiumtest.longtap.longPress();
         await browser.pause(3000);
        await appiumtest.swipe.click();
        // await browser.pause(3000);
        await driver.back();
                //animation
                 await appiumtest.animation.waitForDisplayed();
                await appiumtest.animation.click();
                  await browser.pause(3000);
                 await appiumtest.fadeout.click();
                   await browser.pause(3000);
                  await appiumtest.slidemessage.click(); 
                    await browser.pause(3000);
                  // await appiumtest.repeatanimation.click();
                  //   await browser.pause(1000);
                  //  await appiumtest.activity.click();
                  //    await browser.pause(3000);
                     await driver.back();
                    // touchme

                  await appiumtest.touchme.click();
                  await appiumtest.touch.click();
                  await appiumtest.rerset.click();
                     await browser.pause(3000);
                     await driver.back();
        // //expand bank
                    await appiumtest.bank.click();
                    await appiumtest.username.setValue('practice');
                    await appiumtest.password.setValue('practice');
                  await appiumtest.login.click();
                 await appiumtest.makepayement.click();
                 await appiumtest.phone.setValue('03187750683');
                     await appiumtest.phone.setValue('03187750683');   
                      await appiumtest.name.setValue('waleed'); 
                         await appiumtest.amount.setValue('300');
                             await appiumtest.countrymoney.setValue('spain');
                             await appiumtest.sendpayement.click();
                             await appiumtest.yes.click();
                              await appiumtest.expensereport.click();
                              await appiumtest.add.click();
                              await appiumtest.back1.click();
                              await appiumtest.logout.click();
                     await browser.pause(3000);
                     await driver.back();


    })
})