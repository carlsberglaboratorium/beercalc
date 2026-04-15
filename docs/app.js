const SGA_BY_ALCOHOL_MASS = [
  1.0,
  0.99810199,
  0.996274,
  0.99450867,
  0.99280221,
  0.99115062,
  0.98955005,
  0.98799778,
  0.98649032,
  0.98502097,
  0.98359303,
  0.98220238,
  0.98083812,
  0.97949725,
];

const SGE_BY_REAL_EXTRACT = [
  1.00000131,
  1.0039015,
  1.00780792,
  1.01173899,
  1.01569949,
  1.01968,
  1.02369663,
  1.02773784,
  1.03180625,
  1.03590556,
  1.04003152,
  1.04418918,
  1.048376,
  1.05259118,
  1.05683889,
  1.06111648,
  1.06542393,
  1.0697665,
  1.07413769,
  1.07854047,
  1.08297479,
  1.08744307,
  1.09194279,
  1.09647666,
  1.10104126,
  1.10564076,
  1.11027289,
  1.1149396,
  1.11963714,
  1.12437108,
  1.12914,
];

const PRIMARY_INPUT_KEYS = [
  "oe",
  "er",
  "ea",
  "rdf_asbc",
  "rdf_classic",
  "adf",
  "amas",
  "avol",
  "sga",
  "sge",
  "sg_beer",
];

const VERIFIED_PRIMARY_PAIR_KEYS = new Set(
  [
    ["oe", "er"],
    ["oe", "ea"],
    ["oe", "rdf_asbc"],
    ["oe", "rdf_classic"],
    ["oe", "adf"],
    ["oe", "amas"],
    ["oe", "avol"],
    ["oe", "sga"],
    ["oe", "sge"],
    ["oe", "sg_beer"],
    ["er", "ea"],
    ["er", "rdf_asbc"],
    ["er", "rdf_classic"],
    ["er", "adf"],
    ["er", "amas"],
    ["er", "avol"],
    ["er", "sga"],
    ["er", "sg_beer"],
    ["ea", "amas"],
    ["ea", "avol"],
    ["ea", "sga"],
    ["ea", "sge"],
    ["rdf_asbc", "amas"],
    ["rdf_asbc", "avol"],
    ["rdf_asbc", "sga"],
    ["rdf_asbc", "sge"],
    ["rdf_asbc", "sg_beer"],
    ["rdf_classic", "amas"],
    ["rdf_classic", "avol"],
    ["rdf_classic", "sga"],
    ["rdf_classic", "sge"],
    ["rdf_classic", "sg_beer"],
    ["adf", "amas"],
    ["adf", "avol"],
    ["adf", "sga"],
    ["adf", "sge"],
    ["adf", "sg_beer"],
    ["amas", "sge"],
    ["amas", "sg_beer"],
    ["avol", "sge"],
    ["avol", "sg_beer"],
    ["sga", "sge"],
    ["sga", "sg_beer"],
    ["sge", "sg_beer"],
  ].map((pair) => makePairKey(pair)),
);

const REJECTED_PRIMARY_PAIR_KEYS = new Set(
  [
    ["er", "sge"],
    ["ea", "rdf_asbc"],
    ["ea", "rdf_classic"],
    ["ea", "adf"],
    ["ea", "sg_beer"],
    ["rdf_asbc", "rdf_classic"],
    ["rdf_asbc", "adf"],
    ["rdf_classic", "adf"],
    ["amas", "sga"],
    ["amas", "avol"],
    ["avol", "sga"],
  ].map((pair) => makePairKey(pair)),
);

const ROWS = [
  { key: "doc_id", label: "Doc. id:", unit: "", kind: "labels" },
  { key: "beername", label: "Beer sample:", unit: "", kind: "text-input" },
  { key: "oe", label: "OE%P", unit: "%P", kind: "number-input", decimals: 8 },
  { key: "er", label: "ER%", unit: "%P", kind: "number-input", decimals: 2 },
  { key: "ea", label: "EA%", unit: "%P", kind: "number-input", decimals: 8 },
  { key: "rdf_asbc", label: "RDF%ASBC", unit: "%", kind: "number-input", decimals: 8 },
  { key: "rdf_classic", label: "RDF%Classic", unit: "%", kind: "number-input", decimals: 8 },
  { key: "adf", label: "ADF%", unit: "%", kind: "number-input", decimals: 8 },
  { key: "amas", label: "A%mas", unit: "g/100 g", kind: "number-input", decimals: 2 },
  { key: "avol", label: "A%vol", unit: "ml/100 ml", kind: "number-input", decimals: 8 },
  { key: "sga", label: "SGA", unit: "", kind: "number-input", decimals: 8 },
  { key: "sge", label: "SGE", unit: "", kind: "number-input", decimals: 8 },
  { key: "sg_beer", label: "SGBeer", unit: "", kind: "number-input", decimals: 8 },
  { key: "tmxd", label: "TMXD°", unit: "°C", kind: "derived", decimals: 8 },
  { key: "frzp", label: "FRZP°", unit: "°C", kind: "derived", decimals: 8 },
  { key: "calval", label: "CalVal", unit: "kCal/100 ml", kind: "derived", decimals: 8 },
  { key: "energy", label: "Energy", unit: "kJ/100 ml", kind: "derived", decimals: 8 },
  { key: "bod5", label: "BOD5", unit: "g/liter", kind: "derived", decimals: 8 },
  { key: "hl", label: "hl beer", unit: "hl", kind: "number-input", decimals: 4 },
  { key: "color", label: "Color", unit: "", kind: "number-input", decimals: 4, target: true },
  {
    key: "bitterness",
    label: "Bitterness",
    unit: "",
    kind: "number-input",
    decimals: 4,
    target: true,
  },
  { key: "kg_beer", label: "kgBeer", unit: "kg", kind: "derived", decimals: 4 },
  { key: "kg_oe", label: "kgOE", unit: "kg", kind: "derived", decimals: 4 },
  { key: "kg_er", label: "kgER", unit: "kg", kind: "derived", decimals: 4 },
  { key: "kg_alcohol", label: "kgAlcohol", unit: "kg", kind: "derived", decimals: 4 },
  { key: "kg_bod5", label: "kgBOD5", unit: "kg", kind: "derived", decimals: 4 },
];

const PRESETS = {
  single: {
    beers: [
      { beername: "Reference beer", er: "4.56", amas: "3.45", hl: "", color: "", bitterness: "" },
      {},
      {},
      {},
      {},
    ],
    target: {},
    variableIndex: 0,
  },
  identical_blend: {
    beers: [
      { beername: "Beer 1", er: "4.56", amas: "3.45", hl: "100", color: "", bitterness: "" },
      { beername: "Beer 2", er: "4.56", amas: "3.45", hl: "50", color: "", bitterness: "" },
      {},
      {},
      {},
    ],
    target: {},
    variableIndex: 0,
  },
  non_identical_blend: {
    beers: [
      { beername: "Beer 1", er: "4.56", amas: "3.45", hl: "100", color: "20", bitterness: "30" },
      { beername: "Beer 2", er: "2.00", amas: "1.50", hl: "100", color: "10", bitterness: "15" },
      {},
      {},
      {},
    ],
    target: {},
    variableIndex: 1,
  },
  target_color: {
    beers: [
      { beername: "Beer 1", er: "4.56", amas: "3.45", hl: "100", color: "20", bitterness: "30" },
      { beername: "Beer 2", er: "2.00", amas: "1.50", hl: "", color: "10", bitterness: "15" },
      {},
      {},
      {},
    ],
    target: { color: "15" },
    variableIndex: 1,
  },
};

const DOC_ID_VALUES = {
  calc_0: "Calc No. 1",
  calc_1: "Calc No. 2",
  calc_2: "Calc No. 3",
  calc_3: "Calc No. 4",
  calc_4: "Calc No. 5",
  total: "Total Blend",
  target: "Target",
};
const ACTIVE_BEER_INDEXES = [0, 1];

const ROW_BY_KEY = Object.fromEntries(ROWS.map((row) => [row.key, row]));
const PRIMARY_FIELD_KEYS = PRIMARY_INPUT_KEYS;
const SUPPORT_FIELD_KEYS = ["hl", "color", "bitterness"];
const OUTPUT_GROUPS = [
  { title: "Thermal and energy", keys: ["tmxd", "frzp", "calval", "energy", "bod5"] },
  { title: "Batch mass", keys: ["kg_beer", "kg_oe", "kg_er", "kg_alcohol", "kg_bod5"] },
];
const TOTAL_OUTPUT_GROUPS = [
  { title: "Blend composition", keys: ["oe", "er", "ea", "amas", "avol", "sga", "sge", "sg_beer"] },
  { title: "Blend fermentability", keys: ["rdf_asbc", "rdf_classic", "adf"] },
  { title: "Blend totals", keys: ["hl", "color", "bitterness", "kg_beer", "kg_oe", "kg_er", "kg_alcohol", "kg_bod5"] },
];

const state = createEmptyState();

const bodyElement = document.getElementById("calculator-layout");
const statusMessage = document.getElementById("status-message");

document.getElementById("calculate-button").addEventListener("click", () => render());
document.getElementById("clear-button").addEventListener("click", () => {
  Object.assign(state, createEmptyState());
  render("Cleared all beer columns.", "success");
});

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
    return;
  }

  if (event.key.toLowerCase() !== "c" || isEditableElement(document.activeElement)) {
    return;
  }

  event.preventDefault();
  render("Calculated from keyboard shortcut.", "success");
});

for (const button of document.querySelectorAll("[data-preset]")) {
  button.addEventListener("click", () => {
    const preset = PRESETS[button.dataset.preset];
    Object.assign(state, structuredClone(preset));
    render(`Loaded ${button.textContent}.`, "success");
  });
}

render();

function createEmptyState() {
  return {
    beers: Array.from({ length: 5 }, () => ({
      beername: "",
      oe: "",
      er: "",
      ea: "",
      rdf_asbc: "",
      rdf_classic: "",
      adf: "",
      amas: "",
      avol: "",
      sga: "",
      sge: "",
      sg_beer: "",
      hl: "",
      color: "",
      bitterness: "",
    })),
    target: { color: "", bitterness: "" },
    variableIndex: 0,
    mobileView: "calc_0",
  };
}

function render(message = "", variant = "") {
  const calculations = calculateState();
  renderBody(calculations);

  if (message) {
    setStatus(message, variant);
    return;
  }

  if (calculations.messages.length > 0) {
    setStatus(calculations.messages.join(" "), calculations.level);
    return;
  }

  setStatus(
    "Responsive BeerCalc ready. Enter any verified two-field single-beer pair, then add hl beer to compare blend totals.",
    "success",
  );
}

function renderBody(calculations) {
  bodyElement.innerHTML = isMobileLayout()
    ? renderMobileLayout(calculations)
    : renderDesktopMatrix(calculations);
  window.__beercalcSnapshot = buildComparisonSnapshot(calculations);
  attachInputs();
}

function renderDesktopMatrix(calculations) {
  return `
    <section class="desktop-matrix-wrap">
      <table class="desktop-matrix">
        <thead>
          <tr>
            <th class="label-head">Field</th>
            <th class="unit-head">Unit</th>
            <th>Calc No. 1</th>
            <th>Calc No. 2</th>
            <th>Total Blend</th>
            <th>Target</th>
          </tr>
        </thead>
        <tbody>
          ${ROWS.map((row) => renderDesktopRow(row, calculations)).join("")}
        </tbody>
      </table>
    </section>
  `;
}

function renderDesktopRow(row, calculations) {
  return `
    <tr ${row.key === "hl" ? 'id="variable-row"' : ""}>
      <td class="matrix-row-label">${row.label}</td>
      <td class="matrix-unit">${row.unit}</td>
      ${ACTIVE_BEER_INDEXES.map((index) => renderDesktopBeerCell(row, index, calculations)).join("")}
      ${renderDesktopTotalCell(row, calculations.total)}
      ${renderDesktopTargetCell(row)}
    </tr>
  `;
}

function renderDesktopBeerCell(row, index, calculations) {
  const beerState = state.beers[index];
  const beerResult = calculations.beers[index];

  if (row.kind === "labels") {
    return `<td class="matrix-cell matrix-doc">${DOC_ID_VALUES[`calc_${index}`]}</td>`;
  }

  if (row.kind === "text-input") {
    return `
      <td class="matrix-cell">
        <input
          class="matrix-input"
          type="text"
          data-row="${row.key}"
          data-index="${index}"
          value="${escapeAttribute(beerState[row.key] ?? "")}"
        >
      </td>
    `;
  }

  if (row.kind === "number-input") {
    const rawValue = beerState[row.key] ?? "";
    const computedValue = formatEditable(beerResult?.[row.key], row.decimals);
    const value = rawValue !== "" ? rawValue : computedValue;
    const variableControl = row.key === "hl"
      ? `
        <label class="matrix-variable">
          <input
            type="radio"
            name="variable-component"
            value="${index}"
            ${state.variableIndex === index ? "checked" : ""}
          >
        </label>
      `
      : "";

    return `
      <td class="matrix-cell">
        <div class="matrix-input-wrap ${row.key === "hl" ? "matrix-input-wrap-hl" : ""}">
          <input
            class="matrix-input"
            inputmode="decimal"
            data-row="${row.key}"
            data-index="${index}"
            value="${escapeAttribute(value)}"
          >
          ${variableControl}
        </div>
      </td>
    `;
  }

  return `<td class="matrix-cell matrix-readonly">${formatValue(beerResult?.[row.key], row.decimals)}</td>`;
}

function renderDesktopTotalCell(row, total) {
  if (row.kind === "labels") {
    return `<td class="matrix-cell matrix-doc matrix-total-head">${DOC_ID_VALUES.total}</td>`;
  }
  if (row.kind === "text-input") {
    return `<td class="matrix-cell matrix-total"></td>`;
  }
  return `
    <td class="matrix-cell matrix-total ${row.kind === "derived" ? "matrix-readonly" : ""}">
      ${formatValue(total?.[row.key], row.decimals)}
    </td>
  `;
}

function renderDesktopTargetCell(row) {
  if (row.kind === "labels") {
    return `<td class="matrix-cell matrix-doc matrix-target-head">${DOC_ID_VALUES.target}</td>`;
  }
  if (row.key === "beername") {
    return `<td class="matrix-cell matrix-target matrix-readonly">for blending</td>`;
  }
  if (row.key === "hl") {
    return `<td class="matrix-cell matrix-target matrix-readonly">Variable</td>`;
  }
  if (row.kind === "number-input" && row.target) {
    const value = state.target[row.key] ?? "";
    return `
      <td class="matrix-cell matrix-target">
        <input
          class="matrix-input"
          inputmode="decimal"
          data-target="${row.key}"
          value="${escapeAttribute(value)}"
        >
      </td>
    `;
  }
  return `<td class="matrix-cell matrix-target"></td>`;
}

function renderMobileLayout(calculations) {
  const tabs = [
    { key: "calc_0", label: "Calc 1" },
    { key: "calc_1", label: "Calc 2" },
    { key: "total", label: "Total" },
    { key: "target", label: "Target" },
  ];

  return `
    <section class="mobile-panel-wrap">
      <div class="mobile-tab-row">
        ${tabs
          .map(
            (tab) => `
              <button
                type="button"
                class="mobile-tab ${state.mobileView === tab.key ? "active" : ""}"
                data-mobile-view="${tab.key}"
              >${tab.label}</button>
            `,
          )
          .join("")}
      </div>
      <div class="mobile-panel-body">
        ${renderMobilePanel(calculations)}
      </div>
    </section>
  `;
}

function renderMobilePanel(calculations) {
  if (state.mobileView === "calc_1") {
    return renderBeerCard(1, calculations);
  }
  if (state.mobileView === "total") {
    return renderTotalCard(calculations.total);
  }
  if (state.mobileView === "target") {
    return renderTargetCard();
  }
  return renderBeerCard(0, calculations);
}

function isMobileLayout() {
  return window.innerWidth < 900;
}

function renderBeerCard(index, calculations) {
  const beerState = state.beers[index];
  const beerResult = calculations.beers[index];
  const title = DOC_ID_VALUES[`calc_${index}`];
  const pillClass = state.variableIndex === index ? "card-pill" : "card-pill placeholder";
  const pillText = state.variableIndex === index ? "Variable volume" : "Variable volume";

  return `
    <article class="calc-card beer-card" data-column="calc_${index}">
      <header class="card-header">
        <div>
          <p class="eyebrow">Beer column</p>
          <h2>${title}</h2>
          <p>Use any verified two-field single-beer pair for this column.</p>
        </div>
        <span class="${pillClass}">${pillText}</span>
      </header>
      <div class="card-body">
        <section class="card-section">
          <h3>Identity</h3>
          <div class="field-grid">
            ${renderTextField(ROW_BY_KEY.beername, index, beerState)}
          </div>
        </section>
        <section class="card-section">
          <h3>Primary inputs</h3>
          <div class="field-grid primary-grid">
            ${PRIMARY_FIELD_KEYS.map((key) => renderBeerInputField(ROW_BY_KEY[key], index, beerState, beerResult)).join("")}
          </div>
        </section>
        <section class="card-section" id="${index === 0 ? "variable-row" : ""}">
          <h3>Blend inputs</h3>
          <div class="field-grid support-grid">
            ${renderBeerInputField(ROW_BY_KEY.hl, index, beerState, beerResult, { variableSelector: true })}
            ${renderBeerInputField(ROW_BY_KEY.color, index, beerState, beerResult)}
            ${renderBeerInputField(ROW_BY_KEY.bitterness, index, beerState, beerResult)}
          </div>
        </section>
        ${OUTPUT_GROUPS.map((group) => renderMetricSection(group.title, group.keys, beerResult)).join("")}
      </div>
    </article>
  `;
}

function renderTotalCard(total) {
  return `
    <article class="calc-card total-card" data-column="total_blend">
      <header class="card-header">
        <div>
          <p class="eyebrow">Blend output</p>
          <h2>${DOC_ID_VALUES.total}</h2>
          <p>Computed from the active beer columns with hl beer values.</p>
        </div>
        <span class="card-pill">Read only</span>
      </header>
      <div class="card-body">
        ${TOTAL_OUTPUT_GROUPS.map((group) => renderMetricSection(group.title, group.keys, total)).join("")}
      </div>
    </article>
  `;
}

function renderTargetCard() {
  return `
    <article class="calc-card target-card" data-column="target">
      <header class="card-header">
        <div>
          <p class="eyebrow">Target solving</p>
          <h2>${DOC_ID_VALUES.target}</h2>
          <p>Current supported targets: Color and Bitterness.</p>
        </div>
        <span class="card-pill muted">Blend input</span>
      </header>
      <div class="card-body">
        <section class="card-section">
          <h3>Target values</h3>
          <div class="field-grid target-grid">
            ${renderTargetInputField(ROW_BY_KEY.color)}
            ${renderTargetInputField(ROW_BY_KEY.bitterness)}
          </div>
          <p class="target-note">Select the variable beer via the hl beer control in the chosen beer card.</p>
        </section>
        <section class="card-section">
          <h3>Scope note</h3>
          <div class="metric-grid">
            ${renderStaticMetric("Supported targets", "Color, Bitterness", "Verified")}
            ${renderStaticMetric("Unsupported targets", "Composition targets", "Pending forensics")}
          </div>
          <p class="support-note">Table-driven gravity rows still follow the current reconstructed BeerCalc tables.</p>
        </section>
      </div>
    </article>
  `;
}

function renderTextField(row, index, beerState) {
  return `
    <label class="field-card field-wide">
      <div class="field-head">
        <span class="field-label">${row.label}</span>
      </div>
      <input
        type="text"
        data-row="${row.key}"
        data-index="${index}"
        value="${escapeAttribute(beerState[row.key] ?? "")}"
      >
    </label>
  `;
}

function renderBeerInputField(row, index, beerState, beerResult, options = {}) {
  const rawValue = beerState[row.key] ?? "";
  const computedValue = formatEditable(beerResult?.[row.key], row.decimals);
  const value = rawValue !== "" ? rawValue : computedValue;
  const variableSelector = options.variableSelector
    ? `
      <label class="variable-radio">
        <input
          type="radio"
          name="variable-component"
          value="${index}"
          ${state.variableIndex === index ? "checked" : ""}
        >
        <span class="radio-copy">Variable volume</span>
      </label>
    `
    : "";

  return `
    <label class="field-card ${options.variableSelector ? "field-wide" : ""}">
      <div class="field-head">
        <span class="field-label">${row.label}</span>
        <span class="field-meta">${row.unit || "derived"}</span>
      </div>
      <input
        inputmode="${row.key === "beername" ? "text" : "decimal"}"
        data-row="${row.key}"
        data-index="${index}"
        value="${escapeAttribute(value)}"
      >
      ${variableSelector}
    </label>
  `;
}

function renderTargetInputField(row) {
  const value = state.target[row.key] ?? "";
  return `
    <label class="field-card">
      <div class="field-head">
        <span class="field-label">${row.label}</span>
        <span class="field-meta">${row.unit || "target"}</span>
      </div>
      <input
        inputmode="decimal"
        data-target="${row.key}"
        value="${escapeAttribute(value)}"
      >
    </label>
  `;
}

function renderMetricSection(title, keys, source) {
  return `
    <section class="card-section">
      <h4>${title}</h4>
      <div class="metric-grid">
        ${keys.map((key) => renderMetricCard(ROW_BY_KEY[key], source?.[key])).join("")}
      </div>
    </section>
  `;
}

function renderMetricCard(row, value) {
  const empty = !Number.isFinite(value);
  return `
    <article class="metric-card ${empty ? "empty" : ""}">
      <span class="metric-label">${row.label}</span>
      <span class="metric-value">${empty ? "Not available" : formatValue(value, row.decimals)}</span>
      <span class="metric-unit">${row.unit || "derived"}</span>
    </article>
  `;
}

function renderStaticMetric(label, value, unit) {
  return `
    <article class="metric-card">
      <span class="metric-label">${label}</span>
      <span class="metric-value">${value}</span>
      <span class="metric-unit">${unit}</span>
    </article>
  `;
}

function buildComparisonSnapshot(calculations) {
  const snapshot = {};
  for (const row of ROWS) {
    const values = {};

    for (let index = 0; index < 5; index += 1) {
      values[`calc_${index + 1}`] = snapshotBeerValue(row, index, calculations.beers[index]);
    }

    values.total_blend = snapshotTotalValue(row, calculations.total);
    values.target = snapshotTargetValue(row);
    snapshot[row.label] = { unit: row.unit, values };
  }
  return snapshot;
}

function snapshotBeerValue(row, index, beerResult) {
  if (row.kind === "labels") {
    return DOC_ID_VALUES[`calc_${index}`];
  }

  if (row.kind === "text-input") {
    return state.beers[index][row.key] ?? "";
  }

  if (row.kind === "number-input") {
    const rawValue = state.beers[index][row.key] ?? "";
    return rawValue !== "" ? rawValue : formatEditable(beerResult?.[row.key], row.decimals);
  }

  return formatValue(beerResult?.[row.key], row.decimals);
}

function snapshotTotalValue(row, total) {
  if (row.kind === "labels") {
    return DOC_ID_VALUES.total;
  }
  if (row.kind === "text-input") {
    return "";
  }
  return formatValue(total?.[row.key], row.decimals);
}

function snapshotTargetValue(row) {
  if (row.kind === "labels") {
    return DOC_ID_VALUES.target;
  }
  if (row.key === "beername") {
    return "for blending";
  }
  if (row.kind === "number-input" && row.target) {
    return state.target[row.key] ?? "";
  }
  if (row.key === "hl") {
    return "Variable";
  }
  return "";
}

function attachInputs() {
  for (const input of bodyElement.querySelectorAll("[data-row]")) {
    input.addEventListener("input", (event) => {
      const index = Number.parseInt(event.target.dataset.index, 10);
      const row = event.target.dataset.row;
      state.beers[index][row] = event.target.value;
    });
  }

  for (const input of bodyElement.querySelectorAll("[data-target]")) {
    input.addEventListener("input", (event) => {
      state.target[event.target.dataset.target] = event.target.value;
    });
  }

  for (const radio of bodyElement.querySelectorAll("input[type='radio'][name='variable-component']")) {
    radio.addEventListener("change", (event) => {
      state.variableIndex = Number.parseInt(event.target.value, 10);
      setStatus("Updated variable volume column. Press Calculate to refresh results.", "success");
    });
  }

  for (const button of bodyElement.querySelectorAll("[data-mobile-view]")) {
    button.addEventListener("click", (event) => {
      state.mobileView = event.currentTarget.dataset.mobileView;
      render();
    });
  }
}

function calculateState() {
  const messages = [];
  const beerEvaluations = state.beers.map((beer, index) => calculateBeer(beer, index));
  const beers = beerEvaluations.map((evaluation) => evaluation.result);
  let level = beerEvaluations.some((evaluation) => evaluation.level === "warn") ? "warn" : "success";

  for (const evaluation of beerEvaluations) {
    if (evaluation.message) {
      messages.push(evaluation.message);
    }
  }

  const activeBlendBeers = beers
    .map((beer, index) => ({ beer, index }))
    .filter(({ beer }) => Number.isFinite(beer.hl) && beer.hl > 0 && Number.isFinite(beer.sg_beer));

  let total = null;
  if (activeBlendBeers.length > 0) {
    total = blendBeers(activeBlendBeers.map(({ beer }) => beer));
  }

  const targetResult = solveTarget(beers);
  if (targetResult.message) {
    messages.push(targetResult.message);
    level = targetResult.level;
  }

  if (targetResult.total) {
    total = targetResult.total;
    beers[targetResult.variableIndex] = targetResult.updatedBeer;
    state.beers[targetResult.variableIndex].hl = formatEditable(targetResult.solutionHl, 7);
  }

  if (activeBlendBeers.length === 0 && messages.length === 0) {
    messages.push("Add hl beer to one or more columns to activate blend totals.");
    level = "warn";
  }

  return { beers, total, messages, level };
}

function calculateBeer(beer, index) {
  const hl = parseMaybeNumber(beer.hl);
  const color = parseMaybeNumber(beer.color);
  const bitterness = parseMaybeNumber(beer.bitterness);
  const result = {
    beername: beer.beername ?? "",
    hl,
    color,
    bitterness,
  };

  const primaryEntries = PRIMARY_INPUT_KEYS.map((key) => [key, parseMaybeNumber(beer[key])]).filter(
    ([, value]) => Number.isFinite(value),
  );

  if (primaryEntries.length === 0) {
    return { result, message: "", level: "success" };
  }

  if (primaryEntries.length === 1) {
    return { result, message: "", level: "success" };
  }

  if (primaryEntries.length > 2) {
    return {
      result,
      message: `Calc No. ${index + 1}: enter exactly two primary beer inputs at a time.`,
      level: "warn",
    };
  }

  const pairKey = makePairKey(primaryEntries.map(([key]) => key));
  if (!VERIFIED_PRIMARY_PAIR_KEYS.has(pairKey)) {
    const pairLabel = primaryEntries.map(([key]) => rowLabelForKey(key)).join(" + ");
    const detail = REJECTED_PRIMARY_PAIR_KEYS.has(pairKey)
      ? "BeerCalc rejected or diverged on this pair during forensics."
      : "This pair has not been verified against the live BeerCalc solver yet.";
    return {
      result,
      message: `Calc No. ${index + 1}: ${pairLabel} is not supported in this rebuild. ${detail}`,
      level: "warn",
    };
  }

  const solved = solveBeerFromPrimaryEntries(primaryEntries);
  if (!solved) {
    return {
      result,
      message: `Calc No. ${index + 1}: the verified solver could not recover a beer from the selected inputs.`,
      level: "warn",
    };
  }

  return {
    result: deriveBeerFromAmasEr({
      beername: beer.beername ?? "",
      amas: solved.amas,
      er: solved.er,
      hl,
      color,
      bitterness,
    }),
    message: "",
    level: "success",
  };
}

function deriveBeerFromAmasEr({ beername = "", amas, er, hl = null, color = null, bitterness = null }) {
  const oe = originalExtractFromAlcoholAndRealExtract(amas, er);
  const sga = alcoholMassToSga(amas);
  const sge = extractToSge(er);
  const sgBeer = Number.isFinite(sga) && Number.isFinite(sge) ? sge + sga - 1 : null;
  const ea = Number.isFinite(sgBeer) ? sgBeerToApparentExtract(sgBeer) : null;

  if (
    !Number.isFinite(oe) ||
    !Number.isFinite(sga) ||
    !Number.isFinite(sge) ||
    !Number.isFinite(sgBeer) ||
    !Number.isFinite(ea)
  ) {
    return {
      beername,
      amas,
      er,
      hl,
      color,
      bitterness,
    };
  }

  const rdfAsbc = (100 * (oe - er)) / (oe * (1 - 0.005161 * er));
  const rdfClassic = (100 * (oe - er)) / oe;
  const adf = (100 * (oe - ea)) / oe;
  const avol = (amas * sgBeer) / 0.791;
  const tmxd = 4.0 - 0.65 * er + 0.24 * amas;
  const frzp = -0.2 - 0.42 * amas - 0.04 * oe;
  const calval = sgBeer * (7 * amas + 3.5 * er);
  const energy = sgBeer * (29 * amas + 15 * er);

  const result = {
    beername,
    oe,
    er,
    ea,
    rdf_asbc: rdfAsbc,
    rdf_classic: rdfClassic,
    adf,
    amas,
    avol,
    sga,
    sge,
    sg_beer: sgBeer,
    tmxd,
    frzp,
    calval,
    energy,
    hl,
    color,
    bitterness,
  };

  if (Number.isFinite(hl) && hl > 0) {
    const kgBeer = hl * 100 * sgBeer;
    const kgOe = (kgBeer * oe) / 100;
    const kgEr = (kgBeer * er) / 100;
    const kgAlcohol = (kgBeer * amas) / 100;
    const kgBod5 = 0.9 * (kgAlcohol * 2.09 + kgEr * 1.12);
    const bod5 = (kgBod5 * 10) / hl;

    Object.assign(result, {
      kg_beer: kgBeer,
      kg_oe: kgOe,
      kg_er: kgEr,
      kg_alcohol: kgAlcohol,
      kg_bod5: kgBod5,
      bod5,
    });
  }

  return result;
}

function solveBeerFromPrimaryEntries(primaryEntries) {
  const guesses = buildInitialGuesses(primaryEntries);
  let best = null;

  for (const guess of guesses) {
    const candidate = refineBeerSolution(primaryEntries, guess.amas, guess.er);
    if (isBetterSolution(candidate, best)) {
      best = candidate;
    }
    if (candidate && candidate.score < 1e-9) {
      return candidate;
    }
  }

  if (!best || best.score > 1e-5) {
    const coarse = coarseBeerSearch(primaryEntries);
    if (isBetterSolution(coarse, best)) {
      best = coarse;
    }
    if (coarse) {
      const refined = refineBeerSolution(primaryEntries, coarse.amas, coarse.er);
      if (isBetterSolution(refined, best)) {
        best = refined;
      }
    }
  }

  return best && best.score < 1e-6 ? best : null;
}

function buildInitialGuesses(primaryEntries) {
  const values = Object.fromEntries(primaryEntries);
  const amasSeeds = dedupeNumbers([0.5, 1.5, 3.0, 4.5, 6.0, 8.0, 10.0]);
  const erSeeds = dedupeNumbers([0.5, 2.0, 4.5, 8.0, 12.0, 18.0, 25.0, 32.0]);
  const guesses = [];

  if (Number.isFinite(values.amas)) {
    amasSeeds.push(clamp(values.amas, 0, 13));
  }
  if (Number.isFinite(values.er)) {
    erSeeds.push(clamp(values.er, 0, 40));
  }
  if (Number.isFinite(values.sga)) {
    amasSeeds.push(clamp(sgaToAlcoholMass(values.sga), 0, 13));
  }
  if (Number.isFinite(values.sge)) {
    erSeeds.push(clamp(sgeToExtract(values.sge), 0, 40));
  }
  if (Number.isFinite(values.avol)) {
    amasSeeds.push(clamp(values.avol * 0.791, 0, 13));
  }
  if (Number.isFinite(values.oe)) {
    amasSeeds.push(clamp(values.oe * 0.3, 0, 13));
    erSeeds.push(clamp(values.oe * 0.4, 0, 40));
  }

  const exactGuess = exactGuessFromPrimaryValues(values);
  if (exactGuess) {
    guesses.push(exactGuess);
    amasSeeds.push(exactGuess.amas);
    erSeeds.push(exactGuess.er);
  }

  for (const amas of dedupeNumbers(amasSeeds)) {
    for (const er of dedupeNumbers(erSeeds)) {
      guesses.push({ amas, er });
    }
  }

  return guesses;
}

function exactGuessFromPrimaryValues(values) {
  if (Number.isFinite(values.sga) && Number.isFinite(values.sge)) {
    return { amas: sgaToAlcoholMass(values.sga), er: sgeToExtract(values.sge) };
  }

  if (Number.isFinite(values.sga) && Number.isFinite(values.sg_beer)) {
    const amas = sgaToAlcoholMass(values.sga);
    return { amas, er: sgeToExtract(values.sg_beer - values.sga + 1) };
  }

  if (Number.isFinite(values.sge) && Number.isFinite(values.sg_beer)) {
    const er = sgeToExtract(values.sge);
    return { amas: sgaToAlcoholMass(values.sg_beer - values.sge + 1), er };
  }

  if (Number.isFinite(values.ea) && Number.isFinite(values.sga)) {
    const sgBeer = apparentExtractToSgBeer(values.ea);
    if (!Number.isFinite(sgBeer)) {
      return null;
    }
    return {
      amas: sgaToAlcoholMass(values.sga),
      er: sgeToExtract(sgBeer - values.sga + 1),
    };
  }

  if (Number.isFinite(values.ea) && Number.isFinite(values.sge)) {
    const sgBeer = apparentExtractToSgBeer(values.ea);
    if (!Number.isFinite(sgBeer)) {
      return null;
    }
    return {
      amas: sgaToAlcoholMass(sgBeer - values.sge + 1),
      er: sgeToExtract(values.sge),
    };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.er)) {
    return { amas: alcoholMassFromOriginalAndRealExtract(values.oe, values.er), er: values.er };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.amas)) {
    return { amas: values.amas, er: realExtractFromOriginalAndAlcohol(values.oe, values.amas) };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.rdf_classic)) {
    const er = values.oe * (1 - values.rdf_classic / 100);
    return { amas: alcoholMassFromOriginalAndRealExtract(values.oe, er), er };
  }

  if (Number.isFinite(values.er) && Number.isFinite(values.rdf_classic)) {
    const oe = values.er / (1 - values.rdf_classic / 100);
    return { amas: alcoholMassFromOriginalAndRealExtract(oe, values.er), er: values.er };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.rdf_asbc)) {
    const fraction = values.rdf_asbc / 100;
    const denominator = 1 - 0.005161 * fraction * values.oe;
    if (Math.abs(denominator) < 1e-8) {
      return null;
    }
    const er = (values.oe * (1 - fraction)) / denominator;
    return { amas: alcoholMassFromOriginalAndRealExtract(values.oe, er), er };
  }

  if (Number.isFinite(values.er) && Number.isFinite(values.rdf_asbc)) {
    const fraction = values.rdf_asbc / 100;
    const denominator = 1 - fraction + 0.005161 * fraction * values.er;
    if (Math.abs(denominator) < 1e-8) {
      return null;
    }
    const oe = values.er / denominator;
    return { amas: alcoholMassFromOriginalAndRealExtract(oe, values.er), er: values.er };
  }

  if (Number.isFinite(values.er) && Number.isFinite(values.sga)) {
    return { amas: sgaToAlcoholMass(values.sga), er: values.er };
  }

  if (Number.isFinite(values.er) && Number.isFinite(values.sg_beer)) {
    const sge = extractToSge(values.er);
    return { amas: sgaToAlcoholMass(values.sg_beer - sge + 1), er: values.er };
  }

  if (Number.isFinite(values.amas) && Number.isFinite(values.sge)) {
    return { amas: values.amas, er: sgeToExtract(values.sge) };
  }

  if (Number.isFinite(values.amas) && Number.isFinite(values.sg_beer)) {
    return { amas: values.amas, er: sgeToExtract(values.sg_beer - alcoholMassToSga(values.amas) + 1) };
  }

  if (Number.isFinite(values.avol) && Number.isFinite(values.sg_beer)) {
    const amas = (values.avol * 0.791) / values.sg_beer;
    return { amas, er: sgeToExtract(values.sg_beer - alcoholMassToSga(amas) + 1) };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.sga)) {
    const amas = sgaToAlcoholMass(values.sga);
    return { amas, er: realExtractFromOriginalAndAlcohol(values.oe, amas) };
  }

  if (Number.isFinite(values.oe) && Number.isFinite(values.sge)) {
    const er = sgeToExtract(values.sge);
    return { amas: alcoholMassFromOriginalAndRealExtract(values.oe, er), er };
  }

  return null;
}

function refineBeerSolution(primaryEntries, amasStart, erStart) {
  let amas = clamp(amasStart, 0, 13);
  let er = clamp(erStart, 0, 40);
  let best = null;

  for (let iteration = 0; iteration < 30; iteration += 1) {
    const current = evaluateBeerCandidate(primaryEntries, amas, er);
    if (!current) {
      return best;
    }
    if (isBetterSolution(current, best)) {
      best = current;
    }
    if (current.score < 1e-9) {
      return current;
    }

    const deltaA = Math.max(1e-5, Math.abs(amas) * 1e-5);
    const deltaE = Math.max(1e-5, Math.abs(er) * 1e-5);
    const plusA = evaluateBeerCandidate(primaryEntries, clamp(amas + deltaA, 0, 13), er);
    const plusE = evaluateBeerCandidate(primaryEntries, amas, clamp(er + deltaE, 0, 40));

    if (!plusA || !plusE) {
      return best;
    }

    const j11 = (plusA.residuals[0] - current.residuals[0]) / deltaA;
    const j21 = (plusA.residuals[1] - current.residuals[1]) / deltaA;
    const j12 = (plusE.residuals[0] - current.residuals[0]) / deltaE;
    const j22 = (plusE.residuals[1] - current.residuals[1]) / deltaE;
    const determinant = j11 * j22 - j12 * j21;

    if (!Number.isFinite(determinant) || Math.abs(determinant) < 1e-12) {
      return best;
    }

    const stepA = ((current.residuals[0] * j22) - (current.residuals[1] * j12)) / determinant;
    const stepE = ((j11 * current.residuals[1]) - (j21 * current.residuals[0])) / determinant;

    amas = clamp(amas - clamp(stepA, -1.5, 1.5), 0, 13);
    er = clamp(er - clamp(stepE, -6.0, 6.0), 0, 40);
  }

  return best;
}

function coarseBeerSearch(primaryEntries) {
  let best = null;

  for (let amas = 0; amas <= 13; amas += 0.25) {
    for (let er = 0; er <= 40; er += 0.5) {
      const candidate = evaluateBeerCandidate(primaryEntries, amas, er);
      if (isBetterSolution(candidate, best)) {
        best = candidate;
      }
    }
  }

  return best;
}

function evaluateBeerCandidate(primaryEntries, amas, er) {
  const derived = deriveBeerFromAmasEr({ amas, er });
  if (!Number.isFinite(derived.sg_beer)) {
    return null;
  }

  const residuals = primaryEntries.map(([key, value]) => {
    const metric = derived[key];
    return Number.isFinite(metric) ? metric - value : Number.NaN;
  });

  if (residuals.some((value) => !Number.isFinite(value))) {
    return null;
  }

  const score = Math.max(
    ...primaryEntries.map(([, value], index) => Math.abs(residuals[index]) / Math.max(1, Math.abs(value))),
  );

  return { amas, er, residuals, score };
}

function isBetterSolution(candidate, currentBest) {
  return !!candidate && (!currentBest || candidate.score < currentBest.score);
}

function rowLabelForKey(key) {
  return ROWS.find((row) => row.key === key)?.label ?? key;
}

function blendBeers(beers) {
  const kgBeer = sum(beers.map((beer) => beer.kg_beer));
  const kgOe = sum(beers.map((beer) => beer.kg_oe));
  const kgEr = sum(beers.map((beer) => beer.kg_er));
  const kgAlcohol = sum(beers.map((beer) => beer.kg_alcohol));
  const kgBod5 = sum(beers.map((beer) => beer.kg_bod5));

  if (!Number.isFinite(kgBeer) || kgBeer <= 0) {
    return null;
  }

  const er = (100 * kgEr) / kgBeer;
  const amas = (100 * kgAlcohol) / kgBeer;
  const base = deriveBeerFromAmasEr({ beername: "", er, amas });

  const hl = kgBeer / (100 * base.sg_beer);
  const total = {
    ...base,
    hl,
    kg_beer: kgBeer,
    kg_oe: kgOe,
    kg_er: kgEr,
    kg_alcohol: kgAlcohol,
    kg_bod5: kgBod5,
    bod5: (kgBod5 * 10) / hl,
  };

  const colorInputs = beers.filter((beer) => Number.isFinite(beer.color) && Number.isFinite(beer.hl));
  if (colorInputs.length > 0) {
    total.color = sum(colorInputs.map((beer) => beer.hl * beer.color)) / hl;
  }

  const bitternessInputs = beers.filter(
    (beer) => Number.isFinite(beer.bitterness) && Number.isFinite(beer.kg_beer),
  );
  if (bitternessInputs.length > 0) {
    total.bitterness = sum(
      bitternessInputs.map((beer) => beer.kg_beer * beer.bitterness),
    ) / kgBeer;
  }

  return total;
}

function solveTarget(beers) {
  const targetEntries = Object.entries(state.target)
    .map(([key, value]) => [key, parseMaybeNumber(value)])
    .filter(([, value]) => Number.isFinite(value));

  if (targetEntries.length === 0) {
    return { total: null, message: "", level: "success" };
  }

  if (targetEntries.length > 1) {
    return {
      total: null,
      message: "Enter only one target value at a time.",
      level: "warn",
    };
  }

  const [targetKey, targetValue] = targetEntries[0];
  if (!["color", "bitterness"].includes(targetKey)) {
    return {
      total: null,
      message: "Only Color and Bitterness targets are supported in this version.",
      level: "warn",
    };
  }

  const variableIndex = state.variableIndex;
  const variableBeerState = state.beers[variableIndex];
  const variableBeer = beers[variableIndex];
  if (!Number.isFinite(variableBeer.er) || !Number.isFinite(variableBeer.amas)) {
    return {
      total: null,
      message: "The selected variable column needs one verified two-field beer solve before target solving can run.",
      level: "warn",
    };
  }

  const fixedBeers = beers.filter((_, index) => index !== variableIndex && Number.isFinite(beers[index].hl));
  if (fixedBeers.length === 0) {
    return {
      total: null,
      message: "At least one fixed hl beer value is required before target solving can run.",
      level: "warn",
    };
  }

  const evaluation = (candidateHl) => {
    const candidateEvaluation = calculateBeer({
      ...variableBeerState,
      hl: String(candidateHl),
    }, variableIndex);
    const candidateBeer = candidateEvaluation.result;
    const total = blendBeers([...fixedBeers, candidateBeer]);
    if (!total || !Number.isFinite(total[targetKey])) {
      return { total: null, delta: Number.NaN, beer: candidateBeer };
    }
    return {
      total,
      delta: total[targetKey] - targetValue,
      beer: candidateBeer,
    };
  };

  let lower = 0;
  let lowerEval = evaluation(lower);
  if (Math.abs(lowerEval.delta) < 1e-8) {
    return {
      total: lowerEval.total,
      message: `Solved ${targetKey} target at 0 hl for the variable column.`,
      level: "success",
      variableIndex,
      updatedBeer: lowerEval.beer,
      solutionHl: 0,
    };
  }

  let upper = parseMaybeNumber(variableBeerState.hl);
  if (!Number.isFinite(upper) || upper <= 0) {
    upper = 100;
  }

  let upperEval = evaluation(upper);
  let guard = 0;
  while (
    (!Number.isFinite(upperEval.delta) || Math.sign(lowerEval.delta) === Math.sign(upperEval.delta)) &&
    guard < 24
  ) {
    upper *= 2;
    upperEval = evaluation(upper);
    guard += 1;
  }

  if (!Number.isFinite(upperEval.delta) || Math.sign(lowerEval.delta) === Math.sign(upperEval.delta)) {
    return {
      total: null,
      message: `Target cannot be reached with these beers for ${targetKey}.`,
      level: "warn",
    };
  }

  for (let iteration = 0; iteration < 80; iteration += 1) {
    const mid = (lower + upper) / 2;
    const midEval = evaluation(mid);
    if (!Number.isFinite(midEval.delta)) {
      return {
        total: null,
        message: `Target cannot be reached with these beers for ${targetKey}.`,
        level: "warn",
      };
    }
    if (Math.abs(midEval.delta) < 1e-8) {
      return {
        total: midEval.total,
        message: `Solved ${targetKey} target on the variable column.`,
        level: "success",
        variableIndex,
        updatedBeer: midEval.beer,
        solutionHl: mid,
      };
    }

    if (Math.sign(midEval.delta) === Math.sign(lowerEval.delta)) {
      lower = mid;
      lowerEval = midEval;
    } else {
      upper = mid;
      upperEval = midEval;
    }
  }

  const finalEval = evaluation((lower + upper) / 2);
  return {
    total: finalEval.total,
    message: `Solved ${targetKey} target on the variable column.`,
    level: "success",
    variableIndex,
    updatedBeer: finalEval.beer,
    solutionHl: (lower + upper) / 2,
  };
}

function alcoholMassToSga(amas) {
  if (!Number.isFinite(amas) || amas < 0 || amas > 13) {
    return null;
  }
  const lowerIndex = Math.floor(amas);
  const upperIndex = Math.min(Math.ceil(amas), SGA_BY_ALCOHOL_MASS.length - 1);
  const fraction = amas - lowerIndex;
  const lowerValue = SGA_BY_ALCOHOL_MASS[lowerIndex];
  const upperValue = SGA_BY_ALCOHOL_MASS[upperIndex];
  return lowerValue + (upperValue - lowerValue) * fraction;
}

function sgaToAlcoholMass(sga) {
  if (!Number.isFinite(sga)) {
    return null;
  }

  let lower = 0;
  let upper = 13;
  for (let iteration = 0; iteration < 40; iteration += 1) {
    const midpoint = (lower + upper) / 2;
    const midpointValue = alcoholMassToSga(midpoint);
    if (!Number.isFinite(midpointValue)) {
      return null;
    }
    if (midpointValue > sga) {
      lower = midpoint;
    } else {
      upper = midpoint;
    }
  }
  return (lower + upper) / 2;
}

function extractToSge(er) {
  if (!Number.isFinite(er) || er < 0 || er > 30) {
    return null;
  }
  const lowerIndex = Math.floor(er);
  const upperIndex = Math.min(Math.ceil(er), SGE_BY_REAL_EXTRACT.length - 1);
  const fraction = er - lowerIndex;
  const lowerValue = SGE_BY_REAL_EXTRACT[lowerIndex];
  const upperValue = SGE_BY_REAL_EXTRACT[upperIndex];
  return lowerValue + (upperValue - lowerValue) * fraction;
}

function sgeToExtract(sge) {
  if (!Number.isFinite(sge)) {
    return null;
  }
  let lower = 0;
  let upper = 30;
  for (let iteration = 0; iteration < 40; iteration += 1) {
    const midpoint = (lower + upper) / 2;
    const midpointValue = extractToSge(midpoint);
    if (!Number.isFinite(midpointValue)) {
      return null;
    }
    if (midpointValue < sge) {
      lower = midpoint;
    } else {
      upper = midpoint;
    }
  }
  return (lower + upper) / 2;
}

function sgBeerToApparentExtract(sgBeer) {
  return -463.37 + 668.72 * sgBeer - 205.35 * sgBeer * sgBeer;
}

function apparentExtractToSgBeer(ea) {
  if (!Number.isFinite(ea)) {
    return null;
  }
  const a = 205.35;
  const b = -668.72;
  const c = 463.37 + ea;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) {
    return null;
  }

  const lowerRoot = (-b - Math.sqrt(discriminant)) / (2 * a);
  return lowerRoot > 1 ? lowerRoot : null;
}

function originalExtractFromAlcoholAndRealExtract(amas, er) {
  return ((2.0665 * amas + er) * 100) / (100 + 1.0665 * amas);
}

function realExtractFromOriginalAndAlcohol(oe, amas) {
  return (oe * (100 + 1.0665 * amas)) / 100 - 2.0665 * amas;
}

function alcoholMassFromOriginalAndRealExtract(oe, er) {
  const denominator = 206.65 - 1.0665 * oe;
  if (!Number.isFinite(denominator) || Math.abs(denominator) < 1e-8) {
    return null;
  }
  return (100 * (oe - er)) / denominator;
}

function parseMaybeNumber(value) {
  if (value === null || value === undefined) {
    return null;
  }
  const trimmed = String(value).trim().replace(",", ".");
  if (!trimmed) {
    return null;
  }
  const parsed = Number.parseFloat(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatValue(value, decimals = 8) {
  if (!Number.isFinite(value)) {
    return "";
  }
  return value.toFixed(decimals);
}

function formatEditable(value, decimals = 7) {
  if (!Number.isFinite(value)) {
    return "";
  }
  return value.toFixed(decimals);
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setStatus(message, variant) {
  statusMessage.textContent = message;
  if (variant) {
    statusMessage.dataset.variant = variant;
  } else {
    delete statusMessage.dataset.variant;
  }
}

function isEditableElement(element) {
  if (!(element instanceof HTMLElement)) {
    return false;
  }

  if (element.isContentEditable) {
    return true;
  }

  return ["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName);
}

function sum(values) {
  return values.reduce((total, value) => total + (Number.isFinite(value) ? value : 0), 0);
}

function dedupeNumbers(values) {
  const seen = new Set();
  const deduped = [];
  for (const value of values) {
    if (!Number.isFinite(value)) {
      continue;
    }
    const normalized = value.toFixed(8);
    if (seen.has(normalized)) {
      continue;
    }
    seen.add(normalized);
    deduped.push(value);
  }
  return deduped;
}

function clamp(value, lower, upper) {
  return Math.min(upper, Math.max(lower, value));
}

function makePairKey(pair) {
  return [...pair].sort().join("|");
}
