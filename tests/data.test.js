// Data-shape tests for data.js. Run with plain node (no dependencies):
//   node tests/data.test.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const source = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const context = {};
vm.runInNewContext(source + "\n;({ chips, suffixes, ramModes, fabBrands, foundries, cpuBrands, gpuBrands, armBrands })", context);
// Re-evaluate to capture the returned object literal via a wrapper expression.
const dataset = vm.runInNewContext(`(function(){ ${source}; return { chips, suffixes, ramModes, fabBrands, foundries, cpuBrands, gpuBrands, armBrands }; })()`);

let failures = 0;
function check(name, condition) {
  if (condition) console.log(`ok   - ${name}`);
  else { failures += 1; console.error(`FAIL - ${name}`); }
}

const { chips, suffixes, ramModes, fabBrands, foundries, cpuBrands, gpuBrands, armBrands } = dataset;

check("chips is a non-empty array", Array.isArray(chips) && chips.length >= 20);
check("every chip has required fields", chips.every((c) => c.name && ["CPU", "GPU"].includes(c.type) && c.maker && c.cores && c.architecture && c.tdp && Number.isInteger(c.launch)));
check("chip names are unique", new Set(chips.map((c) => c.name)).size === chips.length);
check("chip launch years are plausible", chips.every((c) => c.launch >= 2010 && c.launch <= 2030));

check("suffixes is a non-empty array", Array.isArray(suffixes) && suffixes.length >= 40);
check("every suffix has maker/family/label/meaning", suffixes.every((s) => s.maker && s.family && s.label && s.meaning));
check("suffix makers are known", suffixes.every((s) => ["AMD", "Intel", "NVIDIA", "Apple", "Qualcomm"].includes(s.maker)));

for (const [name, list, keyA, keyB] of [
  ["ramModes", ramModes, "mode", "effect"],
  ["fabBrands", fabBrands, "code", "detail"],
  ["foundries", foundries, "mode", "effect"],
  ["cpuBrands", cpuBrands, "code", "detail"],
  ["gpuBrands", gpuBrands, "code", "detail"],
  ["armBrands", armBrands, "code", "detail"]
]) {
  check(`${name} is a non-empty array`, Array.isArray(list) && list.length >= 3);
  check(`${name} entries have ${keyA}/${keyB}`, list.every((item) => item[keyA] && item[keyB] && String(item[keyB]).length > 40));
}

// Cross-reference: every chip's maker should appear in at least one brand list.
const brandMakers = new Set([...fabBrands, ...cpuBrands, ...gpuBrands].map((b) => b.code));
check("every chip maker has a brand entry", chips.every((c) => brandMakers.has(c.maker)));

process.exit(failures ? 1 : 0);
