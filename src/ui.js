const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function prompt(req, res) {
  return new Promise((resolve) => rl.question(req, res));
}

function print(msg = "") {
  console.log(msg);
}

function printSeparator() {
  console.log("\n" + "─".repeat(40) + "\n");
}

function close() {
  rl.close();
}

module.exports = { prompt, print, printSeparator, close };
