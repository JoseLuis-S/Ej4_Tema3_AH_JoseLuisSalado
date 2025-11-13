import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { SensorService } from '../../services/sensor.service';


@Component({ selector:'app-sensores', templateUrl:'./sensores.component.html' })
export class SensoresComponent implements OnInit {
accel = { x:0,y:0,z:0 };
lux: number | null = null;
humedad: number | null = null; 


@Output() lightChange = new EventEmitter<number>();


constructor(private sensors: SensorService) {}


ngOnInit(){
this.sensors.startAccelerometer((a)=>{
this.accel = a;
});



try{
// @ts-ignore
const als = new (window as any).AmbientLightSensor();
als.onreading = () => { 
    this.lux = als.illuminance; 
    if (typeof this.lux === 'number') {
        this.lightChange.emit(this.lux); // Emitir solo si es un número
    }
};
als.onerror = (e:any) => console.warn('AmbientLightSensor error', e);
als.start();
}catch(e){
// fallback: algunos plugins nativos de capacitor pueden ofrecer este dato
console.warn('Ambient Light API no disponible', e);
}

this.humedad = null; 
}
}