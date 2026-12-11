// Logic layer. Data lives in data.js (chips, suffixes, ramModes, fabBrands,
// foundries, cpuBrands, gpuBrands, armBrands).

const search = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const makerFilter = document.querySelector("#maker-filter");
const sortSelect = document.querySelector("#sort");
const chipList = document.querySelector("#chip-list");
const resultCount = document.querySelector("#result-count");
const glossarySearch = document.querySelector("#glossary-search");

const SORTS = {
  name: (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  launch: (a, b) => b.launch - a.launch || a.name.localeCompare(b.name),
  maker: (a, b) => a.maker.localeCompare(b.maker) || a.name.localeCompare(b.name)
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function visibleChips() {
  const query = search.value.trim().toLowerCase();
  const type = typeFilter.value;
  const maker = makerFilter.value;
  const results = chips.filter((chip) => {
    const searchable = `${chip.name} ${chip.maker} ${chip.architecture}`.toLowerCase();
    return (type === "all" || chip.type === type) &&
      (maker === "all" || chip.maker === maker) &&
      searchable.includes(query);
  });
  return results.sort(SORTS[sortSelect.value] || SORTS.name);
}

// Extract trailing model-label tokens from a chip name and link them to the
// suffix glossary (e.g. "AMD Ryzen 7 7840U" -> U, "…RTX 4060 Laptop" -> Laptop).
const SUFFIX_TOKEN_RE = /^([0-9]+|[A-Za-z][A-Za-z0-9]*)([A-Z]{1,2}[0-9]*)$/;

function labelMatches(chip) {
  const tokens = chip.name.replace(/^(Intel|AMD|Apple|NVIDIA|Qualcomm)\s+/i, "").split(/\s+/);
  const makerSuffixes = suffixes.filter((s) => s.maker === chip.maker);
  const suffixLabels = new Set(makerSuffixes.map((s) => s.label));
  const matches = [];
  const push = (label, entry, skip) => {
    matches.push({ label, entry });
    return skip;
  };
  for (let i = tokens.length - 1; i >= 0; i -= 1) {
    const twoWord = i > 0 ? `${tokens[i - 1]} ${tokens[i]}` : "";
    if (suffixLabels.has(tokens[i])) {
      push(tokens[i], makerSuffixes.find((s) => s.label === tokens[i]), 1);
    } else if (suffixLabels.has(twoWord)) {
      push(twoWord, makerSuffixes.find((s) => s.label === twoWord), 2);
    } else {
      // Split glued model numbers like "7945HX" into number + trailing suffix.
      const split = tokens[i].match(SUFFIX_TOKEN_RE);
      if (split && suffixLabels.has(split[2])) {
        push(split[2], makerSuffixes.find((s) => s.label === split[2]), 1);
      } else {
        continue; // not a label token; keep scanning backwards
      }
    }
    if (matches.length >= 3) break;
  }
  return matches;
}

function renderChips() {
  const results = visibleChips();
  resultCount.textContent = `${results.length} chip${results.length === 1 ? "" : "s"} found`;
  chipList.innerHTML = results.length ? results.map((chip) => `
    <article class="chip-card">
      <button type="button" class="chip-details" data-chip="${escapeHtml(chip.name)}" aria-haspopup="dialog">
        <span class="badge">${escapeHtml(chip.type)} · ${escapeHtml(chip.maker)}</span>
        <h2>${escapeHtml(chip.name)}</h2>
        <div class="chip-meta">
          <div class="stat"><span>Cores / units</span><strong>${escapeHtml(chip.cores)}</strong></div>
          <div class="stat"><span>Architecture</span><strong>${escapeHtml(chip.architecture)}</strong></div>
          <div class="stat"><span>Power</span><strong>${escapeHtml(chip.tdp)}</strong></div>
          <div class="stat"><span>Launch</span><strong>${escapeHtml(chip.launch)}</strong></div>
        </div>
        <span class="chip-cta">Model labels &amp; details →</span>
      </button>
    </article>
  `).join("") : '<p class="empty-state">No chips match that search.</p>';
}

function infoCard(item) {
  const label = item.label || item.code || item.mode;
  const heading = item.family || item.name || item.mode;
  const explanation = item.meaning || item.detail || item.effect || "";
  const maker = item.maker ? `<span class="info-maker">${escapeHtml(item.maker)}</span>` : "";
  return `
    <article class="info-card">
      <div class="info-head"><span class="badge">${escapeHtml(label)}</span>${maker}</div>
      <h3>${escapeHtml(heading)}</h3>
      <p>${escapeHtml(explanation)}</p>
    </article>`;
}

const glossarySections = [
  { selector: "#suffix-list", title: "Chip suffixes", entries: () => suffixes },
  { selector: "#ram-list", title: "Memory configurations", entries: () => ramModes },
  { selector: "#fab-brand-list", title: "Designers & manufacturers", entries: () => fabBrands },
  { selector: "#fab-foundry-list", title: "Manufacturing terms", entries: () => foundries },
  { selector: "#brand-cpu-list", title: "CPU and SoC brands", entries: () => cpuBrands },
  { selector: "#brand-gpu-list", title: "Graphics brands", entries: () => gpuBrands },
  { selector: "#brand-arm-list", title: "Arm and AI terms", entries: () => armBrands }
];

let activeTab = "chips";

function renderGlossary() {
  const query = glossarySearch.value.trim().toLowerCase();
  let total = 0;
  glossarySections.forEach((section) => {
    const container = document.querySelector(section.selector);
    if (!container) return;
    const matched = section.entries().filter((item) => {
      if (!query) return true;
      const text = Object.values(item).join(" ").toLowerCase();
      return text.includes(query);
    });
    total += matched.length;
    const heading = container.previousElementSibling;
    if (heading && heading.classList.contains("panel-subtitle")) {
      heading.hidden = matched.length === 0 && query !== "";
    }
    container.innerHTML = matched.length
      ? matched.map(infoCard).join("")
      : (query ? "" : '<p class="empty-state">Nothing here yet.</p>');
    if (query && matched.length === 0) container.innerHTML = "";
  });
  const countEl = document.querySelector("#glossary-count");
  if (countEl) countEl.textContent = query ? `${total} glossary entr${total === 1 ? "y" : "ies"} match “${glossarySearch.value.trim()}”` : "";
}

// ---- Detail dialog -----------------------------------------------------------
const dialog = document.querySelector("#chip-dialog");
let lastFocused = null;

function openDialog(chipName) {
  const chip = chips.find((c) => c.name === chipName);
  if (!chip || !dialog) return;
  lastFocused = document.activeElement;
  const body = dialog.querySelector("dialog");
  body.querySelector("#dialog-title").textContent = chip.name;
  body.querySelector("#dialog-badge").textContent = `${chip.type} · ${chip.maker} · ${chip.launch}`;
  body.querySelector("#dialog-stats").innerHTML = `
    <div class="stat"><span>Cores / units</span><strong>${escapeHtml(chip.cores)}</strong></div>
    <div class="stat"><span>Architecture</span><strong>${escapeHtml(chip.architecture)}</strong></div>
    <div class="stat"><span>Typical power</span><strong>${escapeHtml(chip.tdp)}</strong></div>`;
  const matches = labelMatches(chip);
  body.querySelector("#dialog-labels").innerHTML = matches.length
    ? matches.map(({ label, entry }) => `
        <article class="info-card">
          <div class="info-head"><span class="badge">${escapeHtml(entry.kind || "Label")}</span><span class="info-maker">${escapeHtml(entry.maker)} · ${escapeHtml(entry.family)}</span></div>
          <h3>${escapeHtml(label)}</h3>
          <p>${escapeHtml(entry.meaning)}</p>
        </article>`).join("")
    : '<p class="empty-state">No glossary label was detected in this model name.</p>';
  if (typeof body.showModal === "function") body.showModal();
  else body.setAttribute("open", "");
}

function closeDialog() {
  const body = dialog && dialog.querySelector("dialog");
  if (!body) return;
  if (typeof body.close === "function" && body.open) body.close();
  else body.removeAttribute("open");
  if (lastFocused) lastFocused.focus();
}

// ---- Tabs --------------------------------------------------------------------
const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = document.querySelectorAll(".tab-panel");

function activateTab(name, updateUrl = true) {
  if (!tabs.some((t) => t.dataset.tab === name)) name = "chips";
  activeTab = name;
  tabs.forEach((tab) => {
    const active = tab.dataset.tab === name;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  panels.forEach((panel) => {
    const active = panel.dataset.tab === name;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
  if (updateUrl) updateHash();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
});

// Roving-tabindex arrow-key navigation per WAI-ARIA tabs pattern.
document.querySelector(".tabs").addEventListener("keydown", (event) => {
  const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
  if (!keys.includes(event.key)) return;
  event.preventDefault();
  const index = tabs.findIndex((tab) => tab.dataset.tab === activeTab);
  let next = index;
  if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
  if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
  if (event.key === "Home") next = 0;
  if (event.key === "End") next = tabs.length - 1;
  activateTab(tabs[next].dataset.tab);
  tabs[next].focus();
});

// ---- URL state ---------------------------------------------------------------
function updateHash() {
  const params = new URLSearchParams();
  if (activeTab !== "chips") params.set("tab", activeTab);
  if (search.value.trim()) params.set("q", search.value.trim());
  if (typeFilter.value !== "all") params.set("type", typeFilter.value);
  if (makerFilter.value !== "all") params.set("maker", makerFilter.value);
  if (sortSelect.value !== "name") params.set("sort", sortSelect.value);
  const hash = params.toString();
  history.replaceState(null, "", hash ? `#${hash}` : location.pathname + location.search);
}

function readHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (search && params.get("q")) search.value = params.get("q");
  if (typeFilter && params.get("type")) typeFilter.value = params.get("type");
  if (makerFilter && params.get("maker")) makerFilter.value = params.get("maker");
  if (sortSelect && params.get("sort")) sortSelect.value = params.get("sort");
  return params.get("tab") || "chips";
}

window.addEventListener("hashchange", () => activateTab(readHash(), false));

// ---- Wire up -------------------------------------------------------------------
if (makerFilter) {
  const makers = [...new Set(chips.map((chip) => chip.maker))].sort();
  makers.forEach((maker) => {
    const option = document.createElement("option");
    option.value = maker;
    option.textContent = maker;
    makerFilter.appendChild(option);
  });
}

[search, typeFilter, makerFilter, sortSelect].forEach((el) => {
  if (!el) return;
  el.addEventListener("input", () => { renderChips(); updateHash(); });
});

if (glossarySearch) glossarySearch.addEventListener("input", renderGlossary);

if (chipList) {
  chipList.addEventListener("click", (event) => {
    const button = event.target.closest(".chip-details");
    if (button) openDialog(button.dataset.chip);
  });
}

if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) closeDialog();
  });
  dialog.addEventListener("cancel", () => { /* native Esc closes; restore focus below */ });
  dialog.querySelector("dialog").addEventListener("close", () => { if (lastFocused) lastFocused.focus(); });
}

// Restore URL state (shared links / reloads) before the first render so the
// restored search, filters, and sort are reflected in the initial output.
activateTab(readHash(), false);
renderChips();
renderGlossary();
