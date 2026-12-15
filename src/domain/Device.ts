
export abstract class Device {
  constructor(protected name: string) {}

  getName(): string {
    return this.name;
  }

  abstract secure(): void;

  abstract getStatus(): string;
}
