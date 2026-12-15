
import { Light } from "../models/Light";
import { Thermostat } from "../models/Thermostat";

export type UserRole = "Owner" | "Guest";

export class ComfortService {
  private checkAccess(role: UserRole): void {
    if (role !== "Owner" && role !== "Guest") {
      throw new Error("Access denied.");
    }
  }

  turnLightOn(light: Light, role: UserRole): void {
    this.checkAccess(role);
    light.turnOn();
  }

  turnLightOff(light: Light, role: UserRole): void {
    this.checkAccess(role);
    light.turnOff();
  }

  adjustBrightness(light: Light, value: number, role: UserRole): void {
    this.checkAccess(role);
    light.setBrightness(value);
  }

  turnThermostatOn(thermostat: Thermostat, role: UserRole): void {
    this.checkAccess(role);
    thermostat.turnOn();
  }

  turnThermostatOff(thermostat: Thermostat, role: UserRole): void {
    this.checkAccess(role);
    thermostat.turnOff();
  }

  adjustTemperature(thermostat: Thermostat, value: number, role: UserRole): void {
    this.checkAccess(role);
    thermostat.setTemperature(value);
  }
}
