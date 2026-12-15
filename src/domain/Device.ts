import type { NamedEntity } from "./NamedEntity";

export abstract class Device implements NamedEntity {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  abstract secure(): void;

  abstract getStatus(): string;
}