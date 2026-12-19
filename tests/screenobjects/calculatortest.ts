import Page from "../pageobjects/page.js";

class calculator extends Page{
    get click(){
        return $('//android.widget.EditText[@content-desc="No formula"]');
    }
    get two(){
        return $('//android.widget.ImageButton[@content-desc="2"]');
    }
    get add(){
        return $('//android.widget.ImageButton[@content-desc="plus"]');
    }
    get six(){
        return $('//android.widget.ImageButton[@content-desc="6"]');
    }
    get multiply(){
        return $('//android.widget.ImageButton[@content-desc="multiply"]');

    }
    get five(){
        return $('//android.widget.ImageButton[@content-desc="5"]');
    }
    get equal(){
        return $('//android.widget.ImageButton[@content-desc="equals"]');
    }
    get moreoption(){
        return $('//android.widget.Button[@content-desc="More options"]');
    }
    get clearhistory(){
        return $('//android.widget.TextView[@resource-id="com.google.android.calculator:id/title" and @text="Clear history"]');
    }
    get clear(){
        return $('//android.widget.Button[@resource-id="android:id/button1"]');
    }
    get bracket(){
        return $('//android.widget.ImageButton[@content-desc="left or right parenthesis"]');
    }
    get four(){
        return $('//android.widget.ImageButton[@content-desc="4"]');
    }
    get add1(){
        return $('//android.widget.ImageButton[@content-desc="plus"]');
    }
    get four1(){
        return $('//android.widget.ImageButton[@content-desc="4"]');
    }
    get closebracket(){
        return $('//android.widget.ImageButton[@content-desc="left or right parenthesis"]')
    }
    get divide(){
        return $('//android.widget.ImageButton[@content-desc="divide"]');
    }
    get two1(){
        return $('//android.widget.ImageButton[@content-desc="2"]');
    }
    get equal1(){
        return $('//android.widget.ImageButton[@content-desc="equals"]');
    }
    
}
export default new calculator();