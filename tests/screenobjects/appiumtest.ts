import page from "../pageobjects/page.js";

class appium extends page{
    get counter(){
        return $('//android.widget.Button[@content-desc="go-to-counter-screen"]');
    }
    get increment(){
        return $('//android.widget.Button[@content-desc="increment-the-counter"]');
    }
    get decrement(){
        return $('//android.widget.Button[@content-desc="decrement-the-counter"]');
    }
    get reset(){
        return $('//android.widget.Button[@content-desc="reset-the-counter"]');
    }
    get scaleimage(){
        return $('//android.widget.Button[@content-desc="go-to-scale-image-screen"]');

    }
    get echomessage(){
        return $('//android.widget.Button[@content-desc="go-to-echo-screen"]');
    }
    get typesome(){
       return $('//android.widget.EditText[@content-desc="input-user-name"]');
    }
    get ok1(){
       return $('//android.widget.Button[@content-desc="btn-echo"]')
    }
    get echoname(){
        return $('//android.widget.EditText[@content-desc="input-user-name"]');
    }
    get back(){
        return $('//android.widget.ImageButton[@content-desc="Navigate up"]');
    }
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
    get language(){
        return $('//android.widget.Button[@content-desc="go-to-languages-screen"]');
    }
    get select(){
        return $('//android.widget.RadioButton[@resource-id="com.expandtesting.practice:id/rb_language_4"]')
    }
    get submit(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_submit"]');

    }
    get clear(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_clear"]');
    }
    get alertdialouge(){
        return $('//android.widget.Button[@content-desc="open-dialog-popup"]');
    }
    get ok(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_ok"]');
    }
    get countrylist(){
        return $('//android.widget.Button[@content-desc="go-to-countries-list-screen"]');
    }
    get afghanistan(){
        return $('(//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/iv_flag"])[3]');
    }
    get albania(){
       return $('//android.widget.TextView[@resource-id="com.expandtesting.practice:id/tv_country_name" and @text="Albania"]');
    }
    get american(){
        return $('//android.widget.TextView[@resource-id="com.expandtesting.practice:id/tv_country_name" and @text="AmericanSamoa"]');
    }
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
        get gesturedemo(){
        return $('//android.widget.Button[@content-desc="go-to-gesture-screen"]');
    }
       get tap(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnTap"]');
    }
    get doubletap(){
       return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnDoubleTap"]');
    }
    get longtap(){
       return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnLongClick"]');
    }
       get swipe(){
        return $('//android.widget.TextView[@resource-id="com.expandtesting.practice:id/tvSwipeMe"]');
    }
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
      get touchme(){
        return $('//android.widget.Button[@content-desc="go-to-multi_touch-screen"]');
    }  get touch(){
        return $('//android.widget.TextView[@resource-id="com.expandtesting.practice:id/tv_touch_tip"]');
    }
      get rerset(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_reset_counter"]');
    }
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