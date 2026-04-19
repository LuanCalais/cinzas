class Item {
  constructor(name, description, type, effect = null) {
    this.name = name;
    this.description = description;
    this.type = type;
    this.effect = effect;
  }

  use(player) {
    if (this.effect) {
      return `${this.name} não pode ser usado diretamente.`;
    }
    return this.effect(player);
  }

  toString() {
    return `[${this.type.toUpperCase()}] ${this.name} — ${this.description}`;
  }
}

module.exports = { Item };
