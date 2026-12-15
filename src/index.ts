
import { Light } from "./models/Light";
import { Thermostat } from "./models/Thermostat";
import { DoorLock } from "./models/DoorLock";
import { Room } from "./models/Room";

import { DeviceService } from "./services/DeviceService";
import { ComfortService } from "./services/ComfortService";
import { SecurityService } from "./services/SecurityService";

// 1. CREATE SERVICES
const deviceService = new DeviceService();
const comfortService = new ComfortService();
const securityService = new SecurityService();

// 2. CREATE ROOMS
const livingRoom = new Room("Living Room");
const bedroom = new Room("Bedroom");
const kitchen = new Room("Kitchen");

deviceService.addRoom(livingRoom);
deviceService.addRoom(bedroom);
deviceService.addRoom(kitchen);

// 3. CREATE DEVICES
const livingLight = new Light("Living Room Light");
const bedroomLight = new Light("Bedroom Light");
const thermostat = new Thermostat("Main Thermostat");
const mainDoor = new DoorLock("Main Door", "1234");

// 4. ADD DEVICES TO ROOMS
deviceService.addDevice("Living Room", livingLight);
deviceService.addDevice("Bedroom", bedroomLight);
deviceService.addDevice("Living Room", thermostat);
deviceService.addDevice("Living Room", mainDoor);

// 5. DEFINE USERS
const owner = "Owner";
const guest = "Guest";

// 6. TEST COMFORT FEATURES
console.log("\n===== COMFORT TESTS =====");
comfortService.turnLightOn(livingLight, guest);
comfortService.adjustBrightness(livingLight, 75, guest);
comfortService.turnThermostatOn(thermostat, guest);
comfortService.adjustTemperature(thermostat, 24, guest);

// 7. TEST SECURITY FEATURES
console.log("\n===== SECURITY TESTS =====");
securityService.unlockDoor(mainDoor, "1234", owner);

try {
  securityService.unlockDoor(mainDoor, "1234", guest);
} catch (error) {
  console.log("Expected permission error:", (error as Error).message);
}

// 8. TEST VALIDATION
console.log("\n===== VALIDATION TESTS =====");
try {
  livingLight.setBrightness(150);
} catch (error) {
  console.log((error as Error).message);
}

try {
  thermostat.setTemperature(35);
} catch (error) {
  console.log((error as Error).message);
}

// 9. DISPLAY HOME STATUS
deviceService.viewHomeStatus();

// 10. OWNER LEAVES HOME
console.log("\n===== LEAVE HOME =====");
const allDevices = deviceService
  .getRooms()
  .flatMap(room => room.getDevices());

securityService.leaveHome(allDevices, owner);

// 11. FINAL HOME STATUS
deviceService.viewHomeStatus();

console.log("\n===== END OF SIMULATION =====");
