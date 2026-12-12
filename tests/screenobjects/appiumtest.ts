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
    get echoname(){
        return $('//android.widget.EditText[@content-desc="input-user-name"]');
    }
    get back(){
        return $('//android.widget.ImageButton[@content-desc="Navigate up"]');
    }
    get dragdrop(){
        return $('//android.widget.Button[@content-desc="go-to-drag-drop-screen"]');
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
    get argentina(){
        return $('(//android.widget.ImageView[@resource-id="com.expandtesting.practice:id/iv_flag"])[10]');
    }
    get webview(){
        return $('//android.widget.Button[@content-desc="go-to-webview-screen"]');
    }
        get gesturedemo(){
        return $('//android.widget.Button[@content-desc="go-to-gesture-screen"]');
    }
       get tap(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btnTap"]');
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
    get login(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/loginButton"]');
    }
    get close(){
        return $('//android.widget.Button[@resource-id="android:id/button3"]');
    }
    
}
export default new appium();