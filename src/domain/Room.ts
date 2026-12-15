
import { Device } from "./Device";

export class Room {
  private devices: Device[] = [];

  constructor(private name: string) {}

  getName(): string {
    return this.name;
  }

  addDevice(device: Device): void {
    if (this.devices.length >= 5) {
      throw new Error("A room cannot contain more than 5 devices.");
    }

    if (this.devices.some(d => d.getName() === device.getName())) {
      throw new Error("A device with this name already exists in the room.");
    }

    this.devices.push(device);
    console.log(`${device.getName()} added to ${this.name}.`);
  }

  removeDevice(deviceName: string): void {
    const index = this.devices.findIndex(
      device => device.getName() === deviceName
    );

    if (index === -1) {
      throw new Error("Device not found.");
    }

    this.devices.splice(index, 1);
    console.log(`${deviceName} removed from ${this.name}.`);
  }

  getDevices(): Device[] {
    return [...this.devices];
  }
}
