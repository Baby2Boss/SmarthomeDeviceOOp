import { Room } from "../domain/Room";
import { Device } from "../domain/Device";
import { Repository } from "../storage/Repository";
import type { UserRole } from "./ComfortService";

export class DeviceService {
  private rooms: Repository<Room>;
  private devices: Repository<Device>;

  constructor() {
    this.rooms = new Repository<Room>();
    this.devices = new Repository<Device>();
  }

  addRoom(room: Room): void {
    this.rooms.save(room);
  }

  addDevice(role: UserRole, roomName: string, device: Device): void {
    this.checkOwner(role);
    const room = this.findRoom(roomName);

    if (this.devices.exists(device.getName())) {
      throw new Error("A device with this name already exists in the home.");
    }

    room.addDevice(device);
    this.devices.save(device);
  }

  removeDevice(role: UserRole, roomName: string, deviceName: string): void {
    this.checkOwner(role);
    const room = this.findRoom(roomName);

    room.removeDevice(deviceName);
    this.devices.delete(deviceName);
  }

  getHomeStatus(): string[] {
    const lines: string[] = [];

    for (const room of this.rooms.findAll()) {
      lines.push(room.getName() + ":");
      for (const device of room.getDevices()) {
        lines.push("  " + device.getStatus());
      }
    }

    return lines;
  }

  getRooms(): Room[] {
    return this.rooms.findAll();
  }

  private findRoom(roomName: string): Room {
    const room = this.rooms.findByName(roomName);
    if (room === undefined) {
      throw new Error("Room not found.");
    }
    return room;
  }

  private checkOwner(role: UserRole): void {
    if (role !== "Owner") {
      throw new Error("Only the owner can add or remove devices.");
    }
  }
}