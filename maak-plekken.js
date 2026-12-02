// Maakt plekken.js uit plekken-bron.js. Draai: node maak-plekken.js
const fs = require("fs");
const vm = require("vm");
const zandbak = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + "/plekken-bron.js", "utf8"), zandbak);
const plekken = zandbak.window.SPEL_PLEKKEN;
if (!Array.isArray(plekken) || !plekken.length) throw new Error("Geen plekken gevonden in plekken-bron.js");
const versleuteld = Buffer.from(JSON.stringify(plekken), "utf8").toString("base64").split("").reverse().join("");
fs.writeFileSync(__dirname + "/plekken.js",
  "// Gemaakt door maak-plekken.js uit plekken-bron.js. Niet met de hand bewerken.\n" +
  "window.SPEL_PLEKKEN = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(" +
  JSON.stringify(versleuteld) + ".split('').reverse().join('')), (c) => c.charCodeAt(0))));\n");
console.log("plekken.js gemaakt met " + plekken.length + " plekken: " + plekken.map((p) => p.naam).join(", "));
