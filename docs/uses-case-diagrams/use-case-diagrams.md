# Use Case Diagrams Smart Home Device

## Comfort Service

![ComfortService use case diagram](./comfortService.png.jpeg)

### Description

Manages everyday lighting and climate controls for both Owners and Guests. Before executing any action on a Light or Thermostat, it validates that the caller holds an authorized role (Owner or Guest), throwing an "Access denied." error otherwise.

## Device Service

![DeviceService use case diagram](DeviceService.jpeg)

### Description

Handles room and device registration across the smart home using internal repositories. While any caller can add rooms or query home status and room lists, adding or removing devices is restricted strictly to the Owner and includes checks for room existence and unique device names.

## Security Service

![SecurityService uses case diagram](./SecurityService.jpeg)

### Description

Controls access-sensitive home security actions exclusively for the Owner. It verifies owner privileges before unlocking doors (via PIN validation), locking doors, or running leaveHome to call secure() across all registered devices.
