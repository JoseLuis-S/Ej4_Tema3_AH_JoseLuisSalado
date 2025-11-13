import { Component, ViewChild } from '@angular/core';
import { SensorService } from './services/sensor.service';


@Component({ selector: 'app-root', templateUrl: './app.component.html' })
export class AppComponent {
showEureka = false;
audio: HTMLAudioElement;
LUMINOSITY_THRESHOLD = 10; // lux — ajustar según pruebas


constructor(private sensors: SensorService){
this.audio = new Audio('/assets/audio/mi-cancion.mp3');
this.audio.loop = false;
}


onLightChange(lux:number){
if(lux < this.LUMINOSITY_THRESHOLD){
this.activateEureka();
} else {
this.deactivateEureka();
}
}


async activateEureka(){
if(!this.showEureka){
this.showEureka = true;
await this.sensors.setFlash(true);
try{ await this.audio.play(); }catch(e){ console.warn('No se pudo reproducir audio', e); }
}
}
async deactivateEureka(){
if(this.showEureka){
this.showEureka = false;
await this.sensors.setFlash(false);
this.audio.pause();
this.audio.currentTime = 0;
}
}
}