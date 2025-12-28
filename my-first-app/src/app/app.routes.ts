import { Routes } from '@angular/router';
import { CameraTest } from './camera-test/camera-test'; 
import { HomeComponent } from './home/home.component'; // 新增 HomeComponent

export const routes: Routes = [
  { path: '', component: HomeComponent }, // 預設路徑導向 HomeComponent
  { path: 'camera', component: CameraTest }, // 這裡設定網址為 /camera
];
