import type { NamedEntity } from "../domain/NamedEntity";

export class Repository<T extends NamedEntity> {
  private items: Map<string, T>;

  constructor() {
    this.items = new Map<string, T>();
  }

  save(item: T): void {
    if (this.items.has(item.getName())) {
      throw new Error("An item with this name already exists.");
    }
    this.items.set(item.getName(), item);
  }

  findByName(name: string): T | undefined {
    return this.items.get(name);
  }

  exists(name: string): boolean {
    return this.items.has(name);
  }

  findAll(): T[] {
    return Array.from(this.items.values());
  }

  delete(name: string): void {
    if (!this.items.delete(name)) {
      throw new Error("Item not found.");
    }
  }
}