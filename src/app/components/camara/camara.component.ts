import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';


@Component({ selector:'app-camara', templateUrl:'./camara.component.html' })
export class CamaraComponent {
photo: string | null = null;


async takePhoto(){
try{
const image = await Camera.getPhoto({
quality: 80,
allowEditing: false,
resultType: CameraResultType.DataUrl,
source: CameraSource.Camera
});
this.photo = image.dataUrl || null;
}catch(e){ console.error(e); }
}
}