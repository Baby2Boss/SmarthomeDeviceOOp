
import { Device } from "./Device";

export class DoorLock extends Device {
  private locked: boolean = true;

  constructor(name: string, private pin: string) {
    super(name);

    if (!/^\d{4}$/.test(pin)) {
      throw new Error("PIN must contain exactly 4 digits.");
    }
  }

  unlock(inputPin: string): void {
    if (inputPin !== this.pin) {
      throw new Error("Incorrect PIN. Access denied.");
    }

    this.locked = false;
    console.log(`${this.name} unlocked successfully.`);
  }

  lock(): void {
    this.locked = true;
    console.log(`${this.name} is locked.`);
  }

  secure(): void {
    this.lock();
  }

  getStatus(): string {
    return `Door Lock: ${this.name} | Status: ${
      this.locked ? "LOCKED" : "UNLOCKED"
    }`;
  }
}
