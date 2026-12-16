# Sequence Diagrams

## Comfort Service

### Joel

```mermaid
sequenceDiagram
  actor Caller
  participant CS as ComfortService
  participant Light
  participant Thermo as Thermostat

  Caller->>CS: turnLightOn(light, role)
  CS->>CS: checkAccess(role)
  alt role is not Owner or Guest
    CS-->>Caller: throw Error("Access denied.")
  else authorized
    CS->>Light: turnOn()
  end

  Caller->>CS: adjustBrightness(light, value, role)
  CS->>CS: checkAccess(role)
  alt authorized
    CS->>Light: setBrightness(value)
  end

  Caller->>CS: adjustTemperature(thermo, value, role)
  CS->>CS: checkAccess(role)
  alt authorized
    CS->>Thermo: setTemperature(value)
  end
```

## Device Service

### Mariama

```mermaid
sequenceDiagram
  actor Caller
  participant DS as DeviceService
  participant RoomsRepo as Repository~Room~
  participant DevRepo as Repository~Device~
  participant Room
  participant Dev as Device

  Caller->>DS: new DeviceService()
  DS->>RoomsRepo: new Repository()
  DS->>DevRepo: new Repository()

  Caller->>DS: addRoom(room)
  DS->>RoomsRepo: save(room)

  Caller->>DS: addDevice(role, roomName, device)
  DS->>DS: checkOwner(role)
  alt role is not Owner
    DS-->>Caller: throw Error("Only the owner can add or remove devices.")
  else Owner
    DS->>RoomsRepo: findByName(roomName)
    alt room is undefined
      DS-->>Caller: throw Error("Room not found.")
    else room found
      DS->>Dev: getName()
      DS->>DevRepo: exists(name)
      alt device already exists
        DS-->>Caller: throw Error("A device with this name already exists in the home.")
      else unique device
        DS->>Room: addDevice(device)
        DS->>DevRepo: save(device)
      end
    end
  end

  Caller->>DS: removeDevice(role, roomName, deviceName)
  DS->>DS: checkOwner(role)
  DS->>RoomsRepo: findByName(roomName)
  DS->>Room: removeDevice(deviceName)
  DS->>DevRepo: delete(deviceName)

  Caller->>DS: getHomeStatus()
  DS->>RoomsRepo: findAll()
  loop each room
    DS->>Room: getName()
    DS->>Room: getDevices()
    loop each device
      DS->>Dev: getStatus()
    end
  end
  DS-->>Caller: string[]

  Caller->>DS: getRooms()
  DS->>RoomsRepo: findAll()
  DS-->>Caller: Room[]
```

## Security Service

### Mounir

```mermaid
sequenceDiagram
  actor Caller
  participant SS as SecurityService
  participant Door as DoorLock
  participant Dev as Device

  Caller->>SS: unlockDoor(door, pin, role)
  SS->>SS: checkOwner(role)
  alt role is not Owner
    SS-->>Caller: throw Error("Access denied. Owner privileges required.")
  else Owner
    SS->>Door: unlock(pin)
  end

  Caller->>SS: lockDoor(door, role)
  SS->>SS: checkOwner(role)
  alt Owner
    SS->>Door: lock()
  end

  Caller->>SS: leaveHome(devices, role)
  SS->>SS: checkOwner(role)
  alt Owner
    SS->>SS: log departure
    loop each device in devices
      SS->>Dev: secure()
    end
    SS->>SS: log completion
  end
```
