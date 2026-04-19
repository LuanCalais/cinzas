const rooms = {
  shelter: {
    name: "Abrigo Subterrâneo",
    description:
      "Um bunker enferrujado. Paredes de concreto rachado, luz fraca piscando. É onde você acorda.",
    exits: { north: "street", east: "warehouse" },
    enemy: null,
  },
  room: {
    name: "Rua Devastada",
    description:
      "Carros enferrujados, cinzas no chão. O céu é laranja. Silêncio mortal.",
    exits: { south: "shelter", north: "market" },
    enemy: null,
  },
  warehouse: {
    name: "Depósito Abandonado",
    description: "Prateleiras tombadas, caixas vazias. Cheira a óleo queimado.",
    exits: { west: "shelter" },
    enemy: "raider",
  },
  mercado: {
    name: "Mercado em Ruínas",
    description:
      "O teto desabou pela metade. Tem algo se movendo entre as prateleiras.",
    exits: { south: "street" },
    enemy: "mutante",
  },
};

function getRoom(id) {
  return rooms[id] ?? null;
}

module.exports = { getRoom };
