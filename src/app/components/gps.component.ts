import { Component, OnDestroy, OnInit } from '@angular/core';
import { SensorService } from '../services/sensor.service';

@Component({ selector: 'app-gps', templateUrl: './gps.component.html' })
export class GpsComponent implements OnInit, OnDestroy {
latitude: number | null = null;
longitude: number | null = null;
watchId: any;


constructor(private sensors: SensorService) {}


ngOnInit(){
console.log('Iniciando observación de posición...');
this.watchId = this.sensors.watchPosition(
(pos: { latitude: number; longitude: number }) => {
if (!pos) {
console.error('Error al obtener la posición.');
return;
}
console.log('Posición recibida:', pos);
this.latitude = pos.latitude;
this.longitude = pos.longitude;
}
);
}
ngOnDestroy(){
if(this.watchId) {
this.sensors.clearWatch(this.watchId);
console.log('Se detuvo la observación de la posición.');
}
}
}