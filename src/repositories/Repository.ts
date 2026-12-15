
export interface NamedEntity {
  getName(): string;
}

export class Repository<T extends NamedEntity> {
  private items: T[] = [];

  save(item: T): void {
    const exists = this.items.some(
      existing => existing.getName() === item.getName()
    );

    if (exists) {
      throw new Error("An item with this name already exists.");
    }

    this.items.push(item);
    console.log(`${item.getName()} saved successfully.`);
  }

  findByName(name: string): T | undefined {
    return this.items.find(item => item.getName() === name);
  }

  findAll(): T[] {
    return [...this.items];
  }

  delete(name: string): void {
    const index = this.items.findIndex(
      item => item.getName() === name
    );

    if (index === -1) {
      throw new Error("Item not found.");
    }

    this.items.splice(index, 1);
  }
}
