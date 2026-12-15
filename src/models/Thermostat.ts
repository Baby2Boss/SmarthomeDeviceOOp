
import { Device } from "./Device";
import { Switchable } from "../interfaces/Switchable";

export class Thermostat extends Device implements Switchable {
  private isOn: boolean = false;
  private temperature: number = 22;

  turnOn(): void {
    this.isOn = true;
    console.log(`${this.name} is ON.`);
  }

  turnOff(): void {
    this.isOn = false;
    console.log(`${this.name} is OFF.`);
  }

  setTemperature(value: number): void {
    if (value < 16 || value > 30) {
      throw new Error("Temperature must be between 16 and 30°C.");
    }

    this.temperature = value;
    console.log(`${this.name} set to ${value}°C.`);
  }

  secure(): void {
    this.turnOff();
  }

  getStatus(): string {
    return `Thermostat: ${this.name} | Power: ${
      this.isOn ? "ON" : "OFF"
    } | Temperature: ${this.temperature}°C`;
  }
}
