
import { DoorLock } from "../models/DoorLock";
import { Device } from "../models/Device";
import { UserRole } from "./ComfortService";

export class SecurityService {
  private checkOwner(role: UserRole): void {
    if (role !== "Owner") {
      throw new Error("Access denied. Owner privileges required.");
    }
  }

  unlockDoor(door: DoorLock, pin: string, role: UserRole): void {
    this.checkOwner(role);
    door.unlock(pin);
  }

  lockDoor(door: DoorLock, role: UserRole): void {
    this.checkOwner(role);
    door.lock();
  }

  leaveHome(devices: Device[], role: UserRole): void {
    this.checkOwner(role);

    console.log("\nPreparing home for departure...");

    for (const device of devices) {
      device.secure();
    }

    console.log("All devices have been secured.");
  }
}
