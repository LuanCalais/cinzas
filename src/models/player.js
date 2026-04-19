const Inventory = require("./inventory");

class Player {
  constructor(name) {
    this.name = name;
    this.hp = 100;
    this.hpMax = 100;
    this.attack = 10;
    this.defense = 5;
    this.inventory = new Inventory(10);
    this.xp = 0;
    this.level = 1;
  }

  isAlive() {
    return this.hp > 0;
  }

  receivedDamage(damage) {
    const realDamage = Math.max(1, damage - this.defense);
    this.hp = Math.max(0, this.hp - realDamage);
    return realDamage;
  }

  status() {
    return `${this.name} | HP: ${this.hp}/${this.hpMax} | ATK: ${this.attack} | DEF: ${this.defense} | NV: ${this.level}`;
  }
}

module.exports = Player;
