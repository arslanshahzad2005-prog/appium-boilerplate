import Page from "../pageobjects/page.js";

class settings extends Page {
   get connection() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Connection & sharing"]');
   }
   get bluetooth() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Bluetooth"]');
   }
   get wallpaper() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Wallpaper & style"]');
   }
   get display() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Display & brightness"]');
   }
   get sound() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Sounds & vibration"]');
   }
   get notifications() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Notifications"]');
   }
   get feature() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Special features"]');
   }
   get apps() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Apps"]');
   }
   get security() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Security & privacy"]');
   }
   get location() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Location"]');
   }
   get safety() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Safety & emergency"]');
   }
   get storage() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Storage"]');
   }
   get accessibility() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Accessibility"]');
   }
   get control() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Smart control"]');
   }
   get system() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="System"]');
   }
   get aboutphone() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="About phone"]');
   }
   get useraccount() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Users & accounts"]');
   }
   get google() {
      return $('//android.widget.TextView[@resource-id="android:id/title" and @text="Google"]');
   }
}

export default new settings();