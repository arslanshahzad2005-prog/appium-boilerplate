import page from "../pageobjects/page.js";

class appium extends page{
                             //scale image
    get scaleimage(){
        return $('//android.widget.Button[@content-desc="go-to-scale-image-screen"]');

    }
    
                             //drag and drop
    // get back(){
    //     return $('//android.widget.ImageButton[@content-desc="Navigate up"]');
    // }
    get dragdrop(){
        return $('//android.widget.Button[@content-desc="go-to-drag-drop-screen"]');
    }
    get start(){
       return $('//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/paper"]');
    }
    get end(){
       return $('//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/trash"]');
    }
    get click(){
        return $('//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/paper"]');
    }
    get click1(){
        return $('//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/trash"]')
    }
                                    //alert dialouge
    get alertdialouge(){
        return $('//android.widget.Button[@content-desc="open-dialog-popup"]');
    }
    get ok(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_ok"]');
    }
                                   //web view
    get webview(){
        return $('//android.widget.Button[@content-desc="go-to-webview-screen"]');
    }
    get click2(){
       return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/et_url"]');
    }
    get go(){
       return $('//android.widget.Button[@content-desc="btn-navigate"]');
    }
    get clear1(){
       return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_clear"]');
    }
                                    // animation demo
       get animation(){
        return $('//android.widget.Button[@content-desc="go-to-animation-screen"]');
    }
      get fadeout(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnFade"]');
    }  get slidemessage(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnSlideMessage"]');
    }  get repeatanimation(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnRepeat"]');
    } // get activity(){
    //     return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnActivityTransition"]');
    // }
                                  //expand bank
    get bank(){
        return $('//android.widget.Button[@content-desc="go-to-bank-screen"]');
    }
    get username(){
        return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/usernameTextField"]');
    }
    get password(){
        return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/passwordTextField"]');
    }
    get login(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/loginButton"]');
    }
    get makepayement(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/makePaymentButton"]');
    }
    get phone(){
          return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/phoneTextField"]');
    }
      get name(){
           return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/nameTextField"]');
    }  get amount(){
           return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/amountTextField"]');
    }  get countrymoney(){
           return $('//android.widget.EditText[@resource-id="com.expandtesting.practice:id/countryTextField"]');
    }  get sendpayement(){
           return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/sendPaymentButton"]');
    }  get yes(){
           return $('//android.widget.Button[@resource-id="android:id/button1"]');
    }
     get expensereport(){
           return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/expenseReportButton"]');
    } get add(){
           return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/addButton"]');
    } get back1(){
         return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/backButton"]');
    }
     get logout(){
           return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/logoutButton"]');
    } 
}
export default new appium();