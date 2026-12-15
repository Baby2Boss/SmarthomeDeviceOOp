
import { Device } from "./Device";
import { Switchable } from "../interfaces/Switchable";

export class Light extends Device implements Switchable {
  private isOn: boolean = false;
  private brightness: number = 100;

  turnOn(): void {
    this.isOn = true;
    console.log(`${this.name} is ON.`);
  }

  turnOff(): void {
    this.isOn = false;
    console.log(`${this.name} is OFF.`);
  }

  setBrightness(value: number): void {
    if (value < 0 || value > 100) {
      throw new Error("Brightness must be between 0 and 100.");
    }

    this.brightness = value;
    console.log(`${this.name} brightness set to ${value}%.`);
  }

  secure(): void {
    this.turnOff();
  }

  getStatus(): string {
    return `Light: ${this.name} | Power: ${
      this.isOn ? "ON" : "OFF"
    } | Brightness: ${this.brightness}%`;
  }
}
