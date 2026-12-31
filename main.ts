import fs from "fs";
const name = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", fs.readFileSync("/input/" + name).map((c) => ((c | 32) - 97) >>> 0 < 26 ? c ^ 32 : c));
