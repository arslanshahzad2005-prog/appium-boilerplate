import Page from "../pageobjects/page.js";

   
   class quran extends Page{
      get start(){
        return $('//android.widget.TextView[@text="OPEN LIMITED VERSION"]');
      }
      get next(){
        return $('//android.widget.Button[@resource-id="quran.offline.alquran.holyquran.quranpak.quranmajeed.readquranoffline.holybookreading.alquranulkareem:id/btn_next"]');
      }
      get next1(){
        return $('//android.widget.Button[@resource-id="quran.offline.alquran.holyquran.quranpak.quranmajeed.readquranoffline.holybookreading.alquranulkareem:id/btn_next"]');
      }
      get next2(){
          return $('')
      }
   }
   export  default new quran();