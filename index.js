const { prompt, print, close } = require("./src/ui");

async function main() {
  print("=== CINZAS ===\n");
  const nome = await prompt("Como você se chama, sobrevivente?");

  if (!nome.trim()) {
    print("Você precisa de um nome para sobreviver.");
    close();
    return;
  }
}
