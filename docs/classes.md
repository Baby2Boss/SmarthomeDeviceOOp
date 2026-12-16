# Smart Home Device Class Diagrams

This README documents the domain model across the provided TypeScript files in logical creation order: **interfaces** first, followed by the **abstract base class**, and then **concrete domain classes**.

## Logical Creation Order & Type Breakdown

1. **`NamedEntity`** (`NamedEntity.ts`) — **Interface** (`<<interface>>`): contract for entities that expose a name via `getName(): string`.
2. **`Switchable`** (`Switchable.ts`) — **Interface** (`<<interface>>`): contract for devices that support `turnOn(): void` and `turnOff(): void`.
3. **`Device`** (`device.ts`) — **Abstract Class** (`<<abstract>>`): implements `NamedEntity`, provides `protected name: string` and `getName(): string`, and declares abstract `secure(): void` and `getStatus(): string`.
4. **`DoorLock`** (`DoorLock.ts`) — **Concrete Class**: extends `Device`, validates a 4-digit PIN on construction, and implements `unlock`, `lock`, `secure`, and `getStatus`.
5. **`Light`** (`Light.ts`) — **Concrete Class**: extends `Device` and implements `Switchable`, adding power and brightness (`0`–`100`) controls.
6. **`Thermostat`** (`thermostat.ts`) — **Concrete Class**: extends `Device` and implements `Switchable`, adding power and temperature (`16`–`30°C`) controls.
7. **`Room`** (`Room.ts`) — **Concrete Class**: implements `NamedEntity`, holds up to `5` (`MAX_DEVICES`) unique `Device` instances indexed by name in a `Map`.

---

## Complete Domain Class Diagram

```mermaid
classDiagram
    class NamedEntity {
        <<interface>>
        +getName() string
    }

    class Switchable {
        <<interface>>
        +turnOn() void
        +turnOff() void
    }

    class Device {
        <<abstract>>
        #name : string
        +constructor(name: string)
        +getName() string
        +secure()* void
        +getStatus()* string
    }

    class DoorLock {
        -locked : boolean
        -pin : string
        +constructor(name: string, pin: string)
        +unlock(inputPin: string) void
        +lock() void
        +secure() void
        +getStatus() string
    }

    class Light {
        -isOn : boolean
        -brightness : number
        +turnOn() void
        +turnOff() void
        +setBrightness(value: number) void
        +secure() void
        +getStatus() string
    }

    class Thermostat {
        -isOn : boolean
        -temperature : number
        +turnOn() void
        +turnOff() void
        +setTemperature(value: number) void
        +secure() void
        +getStatus() string
    }

    class Room {
        -MAX_DEVICES$ : number
        -name : string
        -devices : Map~string, Device~
        +constructor(name: string)
        +getName() string
        +addDevice(device: Device) void
        +removeDevice(deviceName: string) void
        +getDevices() Device[]
    }

    NamedEntity <|.. Device : implements
    NamedEntity <|.. Room : implements
    Switchable <|.. Light : implements
    Switchable <|.. Thermostat : implements

    Device <|-- DoorLock : extends
    Device <|-- Light : extends
    Device <|-- Thermostat : extends

    Room "1" o-- "0..5" Device : contains
```

## Individual Class Diagrams

### NamedEntity

```mermaid
classDiagram
    class NamedEntity {
        <<interface>>
        +getName() string
    }
```

### Switchable (interface)

```mermaid
classDiagram
    class Switchable {
        <<interface>>
        +turnOn() void
        +turnOff() void
    }
```

### Device (abstract class)

```mermaid
classDiagram
    class NamedEntity {
        <<interface>>
        +getName() string
    }

    class Device {
        <<abstract>>
        #name : string
        +constructor(name: string)
        +getName() string
        +secure()* void
        +getStatus()* string
    }

    NamedEntity <|.. Device : implements
```

### DoorLock

```mermaid
classDiagram
    class Device {
        <<abstract>>
        #name : string
        +getName() string
        +secure()* void
        +getStatus()* string
    }

    class DoorLock {
        -locked : boolean
        -pin : string
        +constructor(name: string, pin: string)
        +unlock(inputPin: string) void
        +lock() void
        +secure() void
        +getStatus() string
    }

    Device <|-- DoorLock : extends
```

### Light

```mermaid
classDiagram
    class Device {
        <<abstract>>
        #name : string
        +getName() string
        +secure()* void
        +getStatus()* string
    }

    class Switchable {
        <<interface>>
        +turnOn() void
        +turnOff() void
    }

    class Light {
        -isOn : boolean
        -brightness : number
        +turnOn() void
        +turnOff() void
        +setBrightness(value: number) void
        +secure() void
        +getStatus() string
    }

    Device <|-- Light : extends
    Switchable <|.. Light : implements
```

### Thermostat

```mermaid
classDiagram
    class Device {
        <<abstract>>
        #name : string
        +getName() string
        +secure()* void
        +getStatus()* string
    }

    class Switchable {
        <<interface>>
        +turnOn() void
        +turnOff() void
    }

    class Thermostat {
        -isOn : boolean
        -temperature : number
        +turnOn() void
        +turnOff() void
        +setTemperature(value: number) void
        +secure() void
        +getStatus() string
    }

    Device <|-- Thermostat : extends
    Switchable <|.. Thermostat : implements
```

### Room

```mermaid
classDiagram
    class NamedEntity {
        <<interface>>
        +getName() string
    }

    class Device {
        <<abstract>>
        <<external reference>>
    }

    class Room {
        -MAX_DEVICES$ : number
        -name : string
        -devices : Map~string, Device~
        +constructor(name: string)
        +getName() string
        +addDevice(device: Device) void
        +removeDevice(deviceName: string) void
        +getDevices() Device[]
    }

    NamedEntity <|.. Room : implements
    Room "1" o-- "0..5" Device : contains
```
