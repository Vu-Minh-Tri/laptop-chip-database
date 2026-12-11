// Minimal DOM smoke test: loads index.html + data.js + app.js in a fake DOM.
const fs = require("fs");
const vm = require("vm");

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.attrs = {}; this.dataset = {};
    this._text = ""; this.innerHTML = ""; this.value = ""; this.hidden = false;
    this.listeners = {};
    this.classList = {
      _set: new Set(),
      add: (c) => this.classList._set.add(c),
      contains: (c) => this.classList._set.has(c),
      toggle: (c, force) => { if (force === undefined) force = !this.classList._set.has(c); force ? this.classList._set.add(c) : this.classList._set.delete(c); return force; }
    };
  }
  set className(v) { this.classList._set = new Set(v.split(/\s+/).filter(Boolean)); }
  get className() { return [...this.classList._set].join(" "); }
  get id() { return this.attrs.id || ""; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k.startsWith("data-")) this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = String(v); }
  getAttribute(k) { return this.attrs[k]; }
  appendChild(c) { this.children.push(c); return c; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text; }
  set hidden(v) { this._hidden = v; }
  get hidden() { return !!this._hidden; }
  get previousElementSibling() { return this._prev || null; }
  focus() {}
  addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
  dispatch(type, event = {}) { (this.listeners[type] || []).forEach((fn) => fn(event)); }
  closest(sel) { return sel === ".chip-details" && this.classList.contains("chip-details") ? this : null; }
  querySelector(sel) { return findIn(this, sel); }
  querySelectorAll(sel) { return findAll(this, sel); }
}

let registry = {};
let activeRegistry = () => registry;
function setActiveRegistry(r) { activeRegistry = () => r; }
function collect(el, map, listSel) {
  if (!el || typeof el.classList === "undefined") return;
  if (listSel === ".tab" && el.classList.contains("tab")) map.tabs.push(el);
  if (listSel === ".tab-panel" && el.classList.contains("tab-panel")) map.panels.push(el);
  el.children.forEach((c) => collect(c, map, listSel));
}
function findIn(root, sel) {
  const map = { tabs: [], panels: [] };
  collect(root, map, "");
  if (sel === ".tabs") return root.querySelector(".tabs") || firstTabContainer(map);
  if (sel.startsWith("#")) return registry[sel.slice(1)] || map.tabs.find((t) => t.id === sel.slice(1)) || null;
  if (sel === "dialog") return registry["chip-dialog"] ? registry["chip-dialog"].children.find((c) => c.tagName === "dialog") : null;
  return null;
}
function firstTabContainer(map) { return { listeners: {}, addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }, dispatch(t, e) { (this.listeners[t] || []).forEach((f) => f(e)); } }; }
function findAll(root, sel) {
  const map = { tabs: [], panels: [] };
  Object.values(activeRegistry()).forEach((el) => collect(el, map, sel));
  return sel === ".tab" ? map.tabs : sel === ".tab-panel" ? map.panels : [];
}

// Build element graph from ids referenced by app.js + structure from index.html.
const html = fs.readFileSync("index.html", "utf8");
const ids = [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
ids.forEach((id) => { registry[id] = new El(id.includes("tab-") ? "button" : "div"); });
// wire tab containers
const tabsNav = new El("nav"); tabsNav.className = "tabs";
const tabEls = ["chips", "suffixes", "ram", "brands", "fabs"].map((name) => {
  const el = registry[`tab-${name}`];
  el.className = "tab" + (name === "chips" ? " active" : "");
  el.dataset.tab = name;
  tabsNav.appendChild(el);
  return el;
});
const panelNames = ["chips", "suffixes", "ram", "brands", "fabs"];
const panelEls = panelNames.map((name) => {
  const el = registry[`panel-${name}`];
  el.className = "tab-panel" + (name === "chips" ? " active" : "");
  el.dataset.tab = name;
  el.hidden = name !== "chips";
  return el;
});
// Give glossary containers a preceding subtitle element so renderGlossary works.
["brand-cpu-list", "brand-gpu-list", "brand-arm-list", "fab-foundry-list"].forEach((id) => {
  const heading = new El("h3"); heading.className = "panel-subtitle";
  registry[id]._prev = heading;
});
// dialog children
const dlg = new El("dialog");
["dialog-title", "dialog-badge", "dialog-stats", "dialog-labels"].forEach((id) => { registry[id] = new El("div"); dlg.appendChild(registry[id]); });
registry["chip-dialog"].appendChild(dlg);
// select defaults
registry["type-filter"].value = "all";
registry["maker-filter"].value = "all";
registry["sort"].value = "name";
registry["search"].value = "";
registry["glossary-search"].value = "";

// The real page loads with only #panel-chips visible; mirror that initial state.
["suffixes", "ram", "brands", "fabs"].forEach((name) => { registry[`panel-${name}`].hidden = true; });

const documentMock = {
  querySelector(sel) {
    if (sel === ".tabs") return tabsNav;
    if (sel.startsWith("#")) return registry[sel.slice(1)] || null;
    return null;
  },
  querySelectorAll: (sel) => findAll(null, sel),
  createElement: (tag) => new El(tag),
  get activeElement() { return null; }
};

const sandbox = {
  document: documentMock,
  window: { addEventListener() {} },
  history: { replaceState() {} },
  location: { hash: "", pathname: "/index.html", search: "" },
  URLSearchParams,
  console
};
sandbox.window.addEventListener = () => {};

vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("data.js", "utf8"), sandbox);
vm.runInContext(fs.readFileSync("app.js", "utf8"), sandbox);

let failures = 0;
function check(name, cond) { if (cond) console.log(`ok   - ${name}`); else { failures++; console.error(`FAIL - ${name}`); } }

check("chips rendered into #chip-list", registry["chip-list"].innerHTML.includes("AMD Ryzen 7 7840U"));
check("result count updated", /21 chips found/.test(registry["result-count"].textContent));
check("default sort is A-Z (Apple before Intel)", registry["chip-list"].innerHTML.indexOf("Apple M2") < registry["chip-list"].innerHTML.indexOf("Intel Core i5"));
check("suffix cards rendered", registry["suffix-list"].innerHTML.includes("HX"));
check("glossary sections rendered", registry["brand-cpu-list"].innerHTML.includes("Core i3"));

// Search filter
registry["search"].value = "rtx";
tabsNav; // noop
registry["search"].dispatch("input");
check("search filters chips", registry["result-count"].textContent === "3 chips found" && registry["chip-list"].innerHTML.includes("RTX 4060"));

// Maker filter
registry["search"].value = "";
registry["maker-filter"].value = "Qualcomm";
registry["maker-filter"].dispatch("input");
check("maker filter works", registry["result-count"].textContent === "1 chip found" && registry["chip-list"].innerHTML.includes("Snapdragon X Elite"));

// Sort by newest
registry["maker-filter"].value = "all";
registry["sort"].value = "launch";
registry["sort"].dispatch("input");
check("newest-first sort puts 2024 chips first", registry["chip-list"].innerHTML.indexOf("2024") < registry["chip-list"].innerHTML.indexOf("2022"));

// Glossary search
registry["glossary-search"].value = "dual-channel";
registry["glossary-search"].dispatch("input");
check("glossary search finds memory entry", registry["ram-list"].innerHTML.includes("Dual-channel"));

// Dialog open via click delegation
registry["chip-list"].dispatch("click", { target: { closest: () => ({ dataset: { chip: "AMD Ryzen 9 7945HX" } }) } });
check("dialog title populated", registry["dialog-title"].textContent === "AMD Ryzen 9 7945HX");
check("dialog links HX suffix", /<h3>HX<\/h3>/.test(registry["dialog-labels"].innerHTML));
check("two-word label match (X Elite)", (() => { registry["chip-list"].dispatch("click", { target: { closest: () => ({ dataset: { chip: "Qualcomm Snapdragon X Elite X1E-84-100" } }) } }); return registry["dialog-labels"].innerHTML.includes("X Elite"); })());

// URL state round-trip: filters are written to the hash and read back on load.
let lastHash = "";
sandbox.history.replaceState = (_s, _t, url) => { lastHash = url; };
registry["search"].value = "rtx";
registry["search"].dispatch("input");
check("hash reflects search query", lastHash.includes("q=rtx"));

// Fresh sandbox with that hash simulates a page reload / shared link.
const registry2 = {};
ids.forEach((id) => { registry2[id] = new El(id.includes("tab-") ? "button" : "div"); });
["suffixes", "ram", "brands", "fabs"].forEach((n) => { registry2[`panel-${n}`].hidden = true; });
["chips", "suffixes", "ram", "brands", "fabs"].forEach((n) => {
  registry2[`tab-${n}`].className = "tab" + (n === "chips" ? " active" : "");
  registry2[`tab-${n}`].dataset.tab = n;
  registry2[`panel-${n}`].className = "tab-panel";
  registry2[`panel-${n}`].dataset.tab = n;
});
const dlg2 = new El("dialog");
["dialog-title", "dialog-badge", "dialog-stats", "dialog-labels"].forEach((id) => { registry2[id] = new El("div"); dlg2.appendChild(registry2[id]); });
registry2["chip-dialog"].appendChild(dlg2);
registry2["type-filter"].value = "all"; registry2["maker-filter"].value = "all";
registry2["sort"].value = "name"; registry2["search"].value = ""; registry2["glossary-search"].value = "";
const tabsNav2 = new El("nav"); tabsNav2.className = "tabs";
["chips","suffixes","ram","brands","fabs"].forEach((n)=>tabsNav2.appendChild(registry2[`tab-${n}`]));
const docMock2 = { querySelector: (sel) => (sel === ".tabs" ? tabsNav2 : (sel.startsWith("#") ? registry2[sel.slice(1)] || null : null)), querySelectorAll: (sel) => findAll(null, sel), createElement: (t) => new El(t), get activeElement() { return null; } };
const winListeners2 = {};
const sandbox2 = { document: docMock2, window: { addEventListener(t, f) { (winListeners2[t] = winListeners2[t] || []).push(f); } }, history: { replaceState() {} }, location: { hash: "#q=rtx&tab=suffixes", pathname: "/index.html", search: "" }, URLSearchParams, console };
setActiveRegistry(registry2);
vm.createContext(sandbox2);
vm.runInContext(fs.readFileSync("data.js", "utf8"), sandbox2);
vm.runInContext(fs.readFileSync("app.js", "utf8"), sandbox2);
setActiveRegistry(registry);
check("reload restores search from hash", registry2["search"].value === "rtx" && registry2["result-count"].textContent === "3 chips found");
check("reload restores tab from hash", registry2["tab-suffixes"].getAttribute("aria-selected") === "true" && !registry2["panel-suffixes"].hidden);

// Tab switching + roving tabindex
registry["tab-suffixes"].dispatch("click");
check("tab switch activates suffix panel", !registry["panel-suffixes"].hidden && registry["panel-chips"].hidden);
check("aria-selected updated", registry["tab-suffixes"].getAttribute("aria-selected") === "true" && registry["tab-chips"].getAttribute("aria-selected") === "false");
check("roving tabindex", registry["tab-suffixes"].tabIndex === 0 && registry["tab-chips"].tabIndex === -1);
let prevented = false;
tabsNav.dispatch("keydown", { key: "ArrowRight", preventDefault: () => { prevented = true; } });
check("arrow key moves tab and prevents default", prevented && registry["tab-ram"].getAttribute("aria-selected") === "true");

process.exit(failures ? 1 : 0);
