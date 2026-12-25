import page from "../pageobjects/page.js";

class appiumtest1 extends page{
                                                 //counter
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
                                                  // echoname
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
                                                //language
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
                                                //countrylist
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
                                               //gesturedemo                                       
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
                                              //touchme
     get touchme(){
        return $('//android.widget.Button[@content-desc="go-to-multi_touch-screen"]');
    }  get touch(){
        return $('//android.widget.TextView[@resource-id="com.expandtesting.practice:id/tv_touch_tip"]');
    }
      get rerset(){
        return $('//android.widget.Button[@resource-id="com.expandtesting.practice:id/btn_reset_counter"]');
    }
}
    export default new appiumtest1();