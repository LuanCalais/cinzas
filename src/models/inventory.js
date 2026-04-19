const { Item } = require("./item");

class Inventory {
  constructor(capacity = 10) {
    this.items = [];
    this.capacity = capacity;
  }

  add(item) {
    if (!(item instanceof Item)) {
      return { success: false, message: "Item inválido." };
    }
    this.items.push(item);
    return { success: true, message: `${item.name} adicionado ao inventário.` };
  }

  remove(itemName) {
    const index = this.items.findIndex((item) => item.name === itemName);
    if (index === -1) {
      return { success: false, message: "Item não encontrado no inventário." };
    }
    this.items.splice(index, 1);
    return { success: true, message: `${itemName} removido do inventário.` };
  }

  hasItem(itemName) {
    return this.items.some((item) => item.name === itemName);
  }

  byType(type) {
    return this.items.filter((item) => item.type === type);
  }

  list() {
    if (this.items.length === 0) {
      return "Inventário vazio.";
    }
    return this.items.map((item) => item.toString()).join("\n");
  }

  get length() {
    return this.items.length;
  }
}

module.exports = Inventory;
