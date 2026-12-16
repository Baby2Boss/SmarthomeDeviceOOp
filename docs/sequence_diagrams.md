# Sequence Diagrams

## Add a device


**Use case:** Add a device (Smart Home: Devices and Rooms)

```mermaid
sequenceDiagram
actor owner as Owner
participant ui as ui: Dashboard
participant service as deviceService: DeviceService
participant rooms as rooms: Repository
participant devices as devices: Repository
participant room as room: Room

owner->>ui: enters name, type, room and clicks Add device
break name is empty
  ui-->>owner: showMessage("Please enter a device name.")
end
ui->>ui: createDevice(type, name)
ui->>service: addDevice(role, roomName, device)
service->>service: checkOwner(role)
break role is not Owner
  service-->>ui: throws Error("Only the owner can add or remove devices.")
  ui-->>owner: showMessage(error message)
end
service->>service: findRoom(roomName)
service->>rooms: findByName(roomName)
rooms-->>service: room
service->>devices: exists(deviceName)
devices-->>service: true or false
break name already used in the home
  service-->>ui: throws Error("A device with this name already exists in the home.")
  ui-->>owner: showMessage(error message)
end
service->>room: addDevice(device)
alt room is full or name used in the room
  room-->>service: throws Error
  service-->>ui: Error
  ui-->>owner: showMessage(error message)
else room has space
  room-->>service: done
  service->>devices: save(device)
  service-->>ui: done
  ui->>ui: renderDashboard()
  ui-->>owner: showMessage("device added")
end
```

**Code it matches**

| Message | File and method |
|---|---|
| `showMessage`, `createDevice`, `renderDashboard` | `src/ui/dashboard.ts`, the click handler of `#add-device-button` |
| `addDevice`, `checkOwner`, `findRoom` | `src/services/DeviceService.ts` |
| `findByName`, `exists`, `save` | `src/storage/Repository.ts` |
| `addDevice` (5-device and duplicate-name rules) | `src/domain/Room.ts` |

**Fragments:** `break` matches the early `throw` statements. `alt` matches the `if` in `Room.addDevice` and the success path after it.