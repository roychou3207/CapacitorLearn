import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
// 在瀏覽器中初始化 Capacitor 網頁版元件
defineCustomElements(window);