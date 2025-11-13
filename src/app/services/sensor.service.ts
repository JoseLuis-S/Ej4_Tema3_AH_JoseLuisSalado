import { Injectable } from '@angular/core';
import { Geolocation, Position } from '@capacitor/geolocation';
import { addListener } from '@capawesome-team/capacitor-accelerometer';
import { turnOn, turnOff } from '@capgo/capacitor-flash';

@Injectable({ providedIn: 'root' })
export class SensorService {
constructor() {}

watchPosition(handler: (pos: {latitude:number, longitude:number}) => void) {
const watchId = Geolocation.watchPosition({}, (position: Position | null) => {
if (!position) {
console.error('Error: No se pudo obtener la posición.');
return;
}
const { latitude, longitude } = position.coords;
handler({ latitude, longitude });
});
return watchId;
}

clearWatch(watchId: string) {
try {
Geolocation.clearWatch({ id: watchId });
} catch (err) {
console.error('Error al limpiar watchPosition:', err);
}
}

startAccelerometer(callback: (a: { x: number; y: number; z: number }) => void) {
addListener('accel', (data: any) => {
callback({ x: data.x, y: data.y, z: data.z });
});
}

async requestMotionPermission() {
if ((DeviceMotionEvent as any)?.requestPermission) {
try {
const res = await (DeviceMotionEvent as any).requestPermission();
return res === 'granted';
} catch { return false; }
}
return true; 
}

async setFlash(on: boolean) {
try {
if (on) await turnOn();
else await turnOff();
return true;
} catch (e) {
console.warn('Flash not available', e);
return false;
}
}
}