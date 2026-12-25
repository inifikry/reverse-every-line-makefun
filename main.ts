const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const answer = text.replace(/[^\n]+/g, line => [...line].reverse().join(""));
fs.writeFileSync("/output/" + name.replace(".in", ".out"), text && !text.endsWith("\n") ? answer + "\n" : answer);
