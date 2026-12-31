import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name).toString("latin1");
let output = "";
if (text.length > 0) {
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();
  lines.reverse();
  output = lines.join("\n") + "\n";
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), Buffer.from(output, "latin1"));
