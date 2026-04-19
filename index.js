const Player = require("./src/models/player");
const { prompt, print, close } = require("./src/ui");

async function main() {
  print("=== CINZAS ===\n");
  const name = await prompt("Como você se chama, sobrevivente?");

  if (!name.trim()) {
    print("Você precisa de um nome para sobreviver.");
    close();
    return;
  }

  const player = new Player(name.trim());
}

main();
