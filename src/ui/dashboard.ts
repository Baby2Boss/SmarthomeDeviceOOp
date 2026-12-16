
import { Light } from "../domain/Light";
import { Thermostat } from "../domain/Thermostat";
import { DoorLock } from "../domain/DoorLock";
import { Room } from "../domain/Room";
import { Device } from "../domain/Device";

import { DeviceService } from "../services/DeviceService";
import { ComfortService, UserRole } from "../services/ComfortService";
import { SecurityService } from "../services/SecurityService";

import "./style.css";

// ==========================================
// 1. APPLICATION SETUP
// ==========================================

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App container not found.");
}

const deviceService = new DeviceService();
const comfortService = new ComfortService();
const securityService = new SecurityService();

let currentRole: UserRole = "Owner";
let notificationTimer: number | undefined;

// ==========================================
// 2. CREATE HOME ROOMS AND DEVICES
// ==========================================

const livingRoom = new Room("Living Room");
const bedroom = new Room("Bedroom");
const kitchen = new Room("Kitchen");

deviceService.addRoom(livingRoom);
deviceService.addRoom(bedroom);
deviceService.addRoom(kitchen);

const livingLight = new Light("Living Room Light");
const bedroomLight = new Light("Bedroom Light");
const thermostat = new Thermostat("Main Thermostat");
const mainDoor = new DoorLock("Main Door", "1234");

deviceService.addDevice("Owner","Living Room", livingLight);
deviceService.addDevice("Owner","Bedroom", bedroomLight);
deviceService.addDevice("Owner","Living Room", thermostat);
deviceService.addDevice("Owner","Living Room", mainDoor);

// ==========================================
// 3. APPLICATION NOTIFICATIONS
// ==========================================

function showMessage(message: string, isError = false): void {
  const notification = document.querySelector<HTMLDivElement>(
    "#notification"
  );

  if (!notification) return;

  notification.textContent = message;
  notification.className = isError
    ? "notification error"
    : "notification success";

  if (notificationTimer !== undefined) {
    window.clearTimeout(notificationTimer);
  }

  notificationTimer = window.setTimeout(() => {
    notification.textContent = "";
    notification.className = "notification";
  }, 3000);
}

// ==========================================
// 4. DEVICE CARDS
// ==========================================

function renderDevice(device: Device): string {
  const status = device.getStatus();

  if (device instanceof Light) {
    const match = status.match(/(\d+)%/);
    const brightness = match ? Number(match[1]) : 100;
    const isOn = status.toLowerCase().includes("on");

    return `
      <article class="device-card">
        <div class="device-heading">
          <span class="device-icon">💡</span>
          <div>
            <h3>${device.getName()}</h3>
            <span class="status ${isOn ? "active" : "inactive"}">
              ${isOn ? "● ON" : "○ OFF"}
            </span>
          </div>
        </div>

        <div class="control-label">
          <span>Brightness</span>
          <strong>${brightness}%</strong>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value="${brightness}"
          data-action="brightness"
          data-device="${device.getName()}"
        />

        <div class="button-group">
          <button data-action="light-on" data-device="${device.getName()}">
            Turn ON
          </button>
          <button data-action="light-off" data-device="${device.getName()}">
            Turn OFF
          </button>
        </div>
      </article>
    `;
  }

  if (device instanceof Thermostat) {
    const match = status.match(/(-?\d+(?:\.\d+)?)\s*°C/);
    const temperature = match ? Number(match[1]) : 22;
    const isOn = status.toLowerCase().includes("on");

    return `
      <article class="device-card">
        <div class="device-heading">
          <span class="device-icon">🌡️</span>
          <div>
            <h3>${device.getName()}</h3>
            <span class="status ${isOn ? "active" : "inactive"}">
              ${isOn ? "● ON" : "○ OFF"}
            </span>
          </div>
        </div>

        <div class="control-label">
          <span>Temperature</span>
          <strong>${temperature}°C</strong>
        </div>

        <input
          type="range"
          min="16"
          max="30"
          value="${temperature}"
          data-action="temperature"
          data-device="${device.getName()}"
        />

        <div class="button-group">
          <button data-action="thermostat-on" data-device="${device.getName()}">
            Turn ON
          </button>
          <button data-action="thermostat-off" data-device="${device.getName()}">
            Turn OFF
          </button>
        </div>
      </article>
    `;
  }

  if (device instanceof DoorLock) {
    const isLocked = status.toLowerCase().includes("locked");

    return `
      <article class="device-card">
        <div class="device-heading">
          <span class="device-icon">🔐</span>
          <div>
            <h3>${device.getName()}</h3>
            <span class="status ${isLocked ? "active" : "warning"}">
              ${isLocked ? "● LOCKED" : "● UNLOCKED"}
            </span>
          </div>
        </div>

        <p class="device-description">Home access control</p>

        <div class="button-group">
          <button
            data-action="unlock"
            data-device="${device.getName()}"
            ${currentRole === "Guest" ? "disabled" : ""}
          >
            Unlock
          </button>
          <button
            data-action="lock"
            data-device="${device.getName()}"
            ${currentRole === "Guest" ? "disabled" : ""}
          >
            Lock
          </button>
        </div>
      </article>
    `;
  }

  return `
    <article class="device-card">
      <h3>${device.getName()}</h3>
      <p>${status}</p>
    </article>
  `;
}

// ==========================================
// 5. ROOM PRESENTATION
// ==========================================

function renderRoom(room: Room, index: number): string {
  const roomIcons = ["🛋️", "🛏️", "🍽️"];
  const devices = room.getDevices();

  return `
    <section class="room-card">
      <div class="room-heading">
        <div class="room-title">
          <span class="room-icon">${roomIcons[index % roomIcons.length]}</span>
          <div>
            <h2>${room.getName()}</h2>
            <p>${devices.length} connected device${devices.length === 1 ? "" : "s"}</p>
          </div>
        </div>
        <span class="room-arrow">↗</span>
      </div>

      <div class="devices-grid">
        ${devices.map(device => renderDevice(device)).join("")}
      </div>
    </section>
  `;
}

// ==========================================
// 6. MAIN DASHBOARD
// ==========================================

function renderDashboard(): void {
  const rooms = deviceService.getRooms();
  const allDevices = rooms.flatMap(room => room.getDevices());

  const activeDevices = allDevices.filter(device => {
    const status = device.getStatus().toLowerCase();

    return status.includes("on") ||
      (device instanceof DoorLock && status.includes("unlocked"));
  }).length;

  const door = allDevices.find(
    device => device instanceof DoorLock
  );

  const doorLocked = door instanceof DoorLock &&
    door.getStatus().toLowerCase().includes("locked");

  app!.innerHTML = `
    <div class="dashboard-layout">

      <!-- SIDEBAR -->

      <aside class="sidebar">
        <div class="brand">
          <span class="brand-icon">⌂</span>
          <div>
            <h2>HOMELY</h2>
            <p>SMART LIVING</p>
          </div>
        </div>

        <div class="sidebar-label">MENU</div>

        <nav class="sidebar-nav">
          <a href="#overview" class="nav-item active">
            <span>▦</span> Overview
          </a>
          <a href="#rooms" class="nav-item">
            <span>⌂</span> My Rooms
          </a>
          <a href="#devices" class="nav-item">
            <span>◈</span> Devices
          </a>
          <a href="#security" class="nav-item">
            <span>♧</span> Security
          </a>
        </nav>

        <div class="sidebar-bottom">
          <div class="sidebar-profile">
            <div class="profile-avatar">H</div>
            <div>
              <strong>Home Owner</strong>
              <p>Smart Residence</p>
            </div>
          </div>
          <p class="sidebar-version">SMART HOME SYSTEM v1.0</p>
        </div>
      </aside>

      <!-- MAIN CONTENT -->

      <main class="main-content">

        <header class="topbar">
          <div>
            <p class="breadcrumb">HOME / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div class="topbar-right">
            <div class="online-indicator">
              <span></span> System Online
            </div>

            <div class="role-selector">
              <label for="role">Role</label>
              <select id="role">
                <option value="Owner" ${currentRole === "Owner" ? "selected" : ""}>
                  Owner
                </option>
                <option value="Guest" ${currentRole === "Guest" ? "selected" : ""}>
                  Guest
                </option>
              </select>
            </div>
          </div>
        </header>

        <div id="notification" class="notification"></div>

        <!-- WELCOME BANNER -->

        <section class="welcome-banner" id="overview">
          <div class="welcome-content">
            <span class="welcome-tag">YOUR HOME, YOUR CONTROL</span>
            <h2>Welcome back, Home Owner.</h2>
            <p>
              Everything is under control. Manage your home
              and enjoy a smarter way of living.
            </p>
            <a href="#rooms" class="welcome-button">
              Explore your home →
            </a>
          </div>

          <div class="welcome-illustration">🏡</div>
        </section>

        <!-- STATISTICS -->

        <section class="stats-grid">
          <div class="stat-card">
            <div class="stat-top">
              <span>Total Rooms</span>
              <span class="stat-icon">⌂</span>
            </div>
            <h2>${rooms.length.toString().padStart(2, "0")}</h2>
            <p>Your connected spaces</p>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span>Devices</span>
              <span class="stat-icon">◈</span>
            </div>
            <h2>${allDevices.length.toString().padStart(2, "0")}</h2>
            <p>Installed devices</p>
          </div>

          <div class="stat-card">
            <div class="stat-top">
              <span>Active Devices</span>
              <span class="stat-icon">⚡</span>
            </div>
            <h2>${activeDevices.toString().padStart(2, "0")}</h2>
            <p>Currently active</p>
          </div>
        </section>

        <!-- ROOMS -->

        <section class="rooms-section" id="rooms">
          <div class="section-heading">
            <div>
              <p class="section-eyebrow">YOUR SPACE</p>
              <h2>My Rooms</h2>
            </div>
            <span class="section-count">${rooms.length} ROOMS</span>
          </div>

          <div class="rooms-grid">
            ${rooms.map((room, index) => renderRoom(room, index)).join("")}
          </div>
        </section>
                <!-- HOME STATUS -->

        <section class="status-section" id="status">
          <div class="section-heading">
            <div>
              <p class="section-eyebrow">REPORT</p>
              <h2>Home Status</h2>
            </div>
          </div>

          <div class="status-report">
            ${deviceService.getHomeStatus().map(line => `
              <p>${line}</p>
            `).join("")}
          </div>
        </section>
                <!-- MANAGE DEVICES -->

        <section class="manage-section" id="manage">
          <div class="section-heading">
            <div>
              <p class="section-eyebrow">MANAGE</p>
              <h2>Add or Remove a Device</h2>
            </div>
          </div>

          <div class="manage-form">
            <input id="new-device-name" type="text" placeholder="Device name" />

            <select id="new-device-type">
              <option value="light">Light</option>
              <option value="thermostat">Thermostat</option>
              <option value="doorlock">Door lock</option>
            </select>

            <select id="new-device-room">
              ${rooms.map(room => `
                <option value="${room.getName()}">${room.getName()}</option>
              `).join("")}
            </select>

            <button id="add-device-button">Add device</button>
          </div>

          <div class="manage-list">
            ${rooms.map(room => `
              <div class="manage-room">
                <h3>${room.getName()}</h3>
                ${room.getDevices().map(device => `
                  <div class="manage-item">
                    <span>${device.getName()}</span>
                    <button
                      data-remove-device="${device.getName()}"
                      data-room="${room.getName()}"
                    >
                      Remove
                    </button>
                  </div>
                `).join("")}
              </div>
            `).join("")}
          </div>
        </section>

        <!-- DEVICES -->

        <section class="all-devices-section" id="devices">
          <div class="section-heading">
            <div>
              <p class="section-eyebrow">CONTROL CENTER</p>
              <h2>Device Management</h2>
            </div>
            <span class="section-count">${allDevices.length} DEVICES</span>
          </div>

          <div class="all-devices-grid">
            ${allDevices.map(device => renderDevice(device)).join("")}
          </div>
        </section>

        <!-- SECURITY -->

        <section class="security-section" id="security">
          <div class="security-heading">
            <div>
              <p class="section-eyebrow">PROTECTION</p>
              <h2>Home Security</h2>
            </div>
            <span class="security-status ${doorLocked ? "secure" : "warning"}">
              ${doorLocked ? "● SECURE" : "● CHECK DOOR"}
            </span>
          </div>

          <div class="security-content">
            <div class="security-icon">🔐</div>
            <div class="security-info">
              <h3>Main Door</h3>
              <p>
                ${doorLocked
                  ? "Your main entrance is locked."
                  : "Your main entrance is currently unlocked."}
              </p>
            </div>
            <div class="security-controls">
              <button
                data-action="leave-home"
                class="leave-home-button"
                ${currentRole === "Guest" ? "disabled" : ""}
              >
                Secure & Leave Home →
              </button>
            </div>
          </div>

          ${currentRole === "Guest"
            ? `<p class="access-notice">Guest mode: security operations are restricted to the Owner.</p>`
            : ""}
        </section>

        <footer>
          <p>HOMELY Smart Home Management System · Academic OOP Project</p>
        </footer>

      </main>
    </div>
  `;

  attachEventListeners();
}

// ==========================================
// 7. FIND DEVICE
// ==========================================

function findDevice(name: string): Device | undefined {
  const rooms = deviceService.getRooms();

  for (const room of rooms) {
    const device = room.getDevices().find(
      item => item.getName() === name
    );

    if (device) return device;
  }

  return undefined;
}
function createDevice(type: string, name: string): Device {
  switch (type) {
    case "light":
      return new Light(name);
    case "thermostat":
      return new Thermostat(name);
    case "doorlock":
      return new DoorLock(name, "1234");
    default:
      throw new Error("Unknown device type.");
  }
}

// ==========================================
// 8. BUTTON EVENTS
// ==========================================

function attachEventListeners(): void {
  const roleSelector = document.querySelector<HTMLSelectElement>("#role");

  roleSelector?.addEventListener("change", event => {
    currentRole = (event.target as HTMLSelectElement).value as UserRole;
    renderDashboard();
    showMessage(`User role changed to ${currentRole}.`);
  });
    const addButton = document.querySelector<HTMLButtonElement>(
    "#add-device-button"
  );

  addButton?.addEventListener("click", () => {
    const nameInput =
      document.querySelector<HTMLInputElement>("#new-device-name");
    const typeSelect =
      document.querySelector<HTMLSelectElement>("#new-device-type");
    const roomSelect =
      document.querySelector<HTMLSelectElement>("#new-device-room");

    if (!nameInput || !typeSelect || !roomSelect) return;

    try {
      const name = nameInput.value.trim();

      if (name === "") {
        throw new Error("Please enter a device name.");
      }

      const device = createDevice(typeSelect.value, name);
      deviceService.addDevice(currentRole, roomSelect.value, device);

      renderDashboard();
      showMessage(`${name} added to ${roomSelect.value}.`);
    } catch (error) {
      showMessage(
        error instanceof Error ? error.message : "Could not add the device.",
        true
      );
    }
  });

  document
    .querySelectorAll<HTMLButtonElement>("button[data-remove-device]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const deviceName = button.dataset.removeDevice;
        const roomName = button.dataset.room;

        if (!deviceName || !roomName) return;

        try {
          deviceService.removeDevice(currentRole, roomName, deviceName);

          renderDashboard();
          showMessage(`${deviceName} removed from ${roomName}.`);
        } catch (error) {
          showMessage(
            error instanceof Error
              ? error.message
              : "Could not remove the device.",
            true
          );
        }
      });
    });

  document.querySelectorAll<HTMLButtonElement>("button[data-action]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const action = button.dataset.action;
        const deviceName = button.dataset.device;

        try {
          if (action === "leave-home") {
            const devices = deviceService.getRooms()
              .flatMap(room => room.getDevices());

            securityService.leaveHome(devices, currentRole);

            renderDashboard();
            showMessage("Home secured successfully.");
            return;
          }

          if (!deviceName) return;

          const device = findDevice(deviceName);

          if (!device) {
            throw new Error("Device not found.");
          }

          switch (action) {
            case "light-on":
              if (device instanceof Light) {
                comfortService.turnLightOn(device, currentRole);
              }
              break;

            case "light-off":
              if (device instanceof Light) {
                comfortService.turnLightOff(device, currentRole);
              }
              break;

            case "thermostat-on":
              if (device instanceof Thermostat) {
                comfortService.turnThermostatOn(device, currentRole);
              }
              break;

            case "thermostat-off":
              if (device instanceof Thermostat) {
                comfortService.turnThermostatOff(device, currentRole);
              }
              break;

            case "unlock": {
              if (!(device instanceof DoorLock)) break;

              const pin = window.prompt("Enter the 4-digit PIN:");

              if (pin === null) return;

              securityService.unlockDoor(device, pin, currentRole);
              break;
            }

            case "lock":
              if (device instanceof DoorLock) {
                securityService.lockDoor(device, currentRole);
              }
              break;
          }

          renderDashboard();
          showMessage("Operation completed successfully.");

        } catch (error) {
          showMessage(
            error instanceof Error ? error.message : "Operation failed.",
            true
          );
        }
      });
    });

  // ========================================
  // SLIDER EVENTS
  // ========================================

  document.querySelectorAll<HTMLInputElement>('input[data-action]')
    .forEach(input => {
      input.addEventListener("change", event => {
        const target = event.target as HTMLInputElement;

        const action = target.dataset.action;
        const deviceName = target.dataset.device;

        if (!deviceName) return;

        const device = findDevice(deviceName);

        if (!device) return;

        try {
          if (action === "brightness" && device instanceof Light) {
            comfortService.adjustBrightness(
              device,
              Number(target.value),
              currentRole
            );
          }

          if (action === "temperature" && device instanceof Thermostat) {
            comfortService.adjustTemperature(
              device,
              Number(target.value),
              currentRole
            );
          }

          renderDashboard();
          showMessage("Settings updated successfully.");

        } catch (error) {
          renderDashboard();
          showMessage(
            error instanceof Error ? error.message : "Update failed.",
            true
          );
        }
      });
    });
}

// ==========================================
// 9. START APPLICATION
// ==========================================

renderDashboard();
