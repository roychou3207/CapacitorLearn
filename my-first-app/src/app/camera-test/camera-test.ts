import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-camera-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camera-test.html',
  styleUrl: './camera-test.css',
})
export class CameraTest {
  constructor(private cdr: ChangeDetectorRef) {}
  myImage: string | undefined;
  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera // 開啟相機
      });
      if (image.webPath) {
        this.myImage = image.webPath;
        // 手動強迫更新畫面
        this.cdr.detectChanges(); 
      }
    } catch (error) {
      console.log('使用者取消或發生錯誤');
    }
  }

}
