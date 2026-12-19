import Page from "../pageobjects/page.js";

class tajweed extends Page{
get tajweed(){
    return $('//android.widget.TextView[@text="تجوید"]');
}
get taruf(){
    return $('(//android.widget.ImageView[@content-desc="Open"])[1]');
}
get zoomin(){
    return $('//android.widget.ImageButton[@content-desc="Zoom in"]');
}
get zoomout(){
    return $('//android.widget.ImageButton[@content-desc="Zoom out"]');
}
}
export default new tajweed();