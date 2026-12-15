
import { Room } from "../models/Room";
import { Device } from "../models/Device";
import { Repository } from "../repositories/Repository";

export class DeviceService {
  private rooms = new Repository<Room>();

  addRoom(room: Room): void {
    this.rooms.save(room);
  }

  addDevice(roomName: string, device: Device): void {
    const room = this.rooms.findByName(roomName);

    if (!room) {
      throw new Error("Room not found.");
    }

    room.addDevice(device);
  }

  removeDevice(roomName: string, deviceName: string): void {
    const room = this.rooms.findByName(roomName);

    if (!room) {
      throw new Error("Room not found.");
    }

    room.removeDevice(deviceName);
  }

  viewHomeStatus(): void {
    console.log("\n===== SMART HOME STATUS =====");

    for (const room of this.rooms.findAll()) {
      console.log(`\nRoom: ${room.getName()}`);

      for (const device of room.getDevices()) {
        console.log(device.getStatus());
      }
    }
  }

  getRooms(): Room[] {
    return this.rooms.findAll();
  }
}
