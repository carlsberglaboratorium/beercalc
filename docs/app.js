const WATER_DENSITY_20C = 998.2071;
const OIML_DENSITY_BY_ALCOHOL_MASS = [
  998.2,
  996.31,
  994.49,
  992.67,
  991.02,
  989.38,
  987.78,
  986.24,
  984.73,
  983.27,
  981.85,
  980.46,
  979.1,
  977.76,
];

const ROWS = [
  { key: "doc_id", label: "Doc. id:", unit: "", kind: "labels" },
  { key: "beername", label: "Beer sample:", unit: "", kind: "text-input" },
  { key: "oe", label: "OE%P", unit: "%P", kind: "derived", decimals: 8 },
  { key: "er", label: "ER%", unit: "%P", kind: "number-input", decimals: 2 },
  { key: "ea", label: "EA%", unit: "%P", kind: "derived", decimals: 8 },
  { key: "rdf_asbc", label: "RDF%ASBC", unit: "%", kind: "derived", decimals: 8 },
  { key: "rdf_classic", label: "RDF%Classic", unit: "%", kind: "derived", decimals: 8 },
  { key: "adf", label: "ADF%", unit: "%", kind: "derived", decimals: 8 },
  { key: "amas", label: "A%mas", unit: "g/100 g", kind: "number-input", decimals: 2 },
  { key: "avol", label: "A%vol", unit: "ml/100 ml", kind: "derived", decimals: 8 },
  { key: "sga", label: "SGA", unit: "", kind: "derived", decimals: 8 },
  { key: "sge", label: "SGE", unit: "", kind: "derived", decimals: 8 },
  { key: "sg_beer", label: "SGBeer", unit: "", kind: "derived", decimals: 8 },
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

const state = createEmptyState();

const bodyElement = document.getElementById("matrix-body");
const statusMessage = document.getElementById("status-message");

document.getElementById("calculate-button").addEventListener("click", () => render());
document.getElementById("clear-button").addEventListener("click", () => {
  Object.assign(state, createEmptyState());
  render("Cleared all beer columns.", "success");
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
      er: "",
      amas: "",
      hl: "",
      color: "",
      bitterness: "",
    })),
    target: { color: "", bitterness: "" },
    variableIndex: 0,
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
    "Legacy matrix ready. Use the fixture loaders or enter ER% + A%mas per beer.",
    "success",
  );
}

function renderBody(calculations) {
  bodyElement.innerHTML = ROWS.map((row) => renderRow(row, calculations)).join("");
  attachInputs();
}

function renderRow(row, calculations) {
  const cells = [];

  for (let index = 0; index < 5; index += 1) {
    cells.push(renderBeerCell(row, index, calculations));
  }

  return `
    <tr>
      <td class="row-label">${row.label}</td>
      <td class="unit-label">${row.unit}</td>
      ${cells.join("")}
      ${renderTotalCell(row, calculations.total)}
      ${renderTargetCell(row)}
    </tr>
  `;
}

function renderBeerCell(row, index, calculations) {
  const beerState = state.beers[index];
  const beerResult = calculations.beers[index];
  const columnKey = `calc_${index}`;
  const alignClass = row.kind === "text-input" ? "align-left" : "align-right";

  if (row.kind === "labels") {
    return `
      <td class="value-cell classic-label">
        <div class="cell-pad">${DOC_ID_VALUES[columnKey]}</div>
      </td>
    `;
  }

  if (row.kind === "text-input") {
    return `
      <td class="value-cell classic-beer">
        <div class="cell-pad">
        <input
          class="matrix-input text-input classic-beer-input"
          data-row="${row.key}"
          data-index="${index}"
          value="${escapeAttribute(beerState[row.key] ?? "")}"
        >
        </div>
      </td>
    `;
  }

  if (row.kind === "number-input" && row.key === "hl") {
    const value = beerState[row.key] ?? "";
    return `
      <td class="value-cell classic-beer headerish">
        <div class="cell-pad">
          <div class="hl-stack">
            <input
              class="matrix-input classic-beer-input"
              inputmode="decimal"
              data-row="${row.key}"
              data-index="${index}"
              value="${escapeAttribute(value)}"
            >
            <label class="variable-radio">
              <input
                type="radio"
                name="variable-component"
                value="${index}"
                ${state.variableIndex === index ? "checked" : ""}
              >
            </label>
          </div>
        </div>
      </td>
    `;
  }

  if (row.kind === "number-input" || row.kind === "derived") {
    const value = beerState[row.key] ?? "";
    if (row.kind === "number-input") {
      return `
        <td class="value-cell classic-beer">
          <div class="cell-pad">
            <input
              class="matrix-input classic-beer-input"
              inputmode="decimal"
              data-row="${row.key}"
              data-index="${index}"
              value="${escapeAttribute(value)}"
            >
          </div>
        </td>
      `;
    }

    const cellValue = beerResult?.[row.key];
    return `
      <td class="value-cell classic-beer">
        <div class="cell-pad ${alignClass}">
          <span class="readonly-value ${alignClass}">${formatValue(cellValue, row.decimals)}</span>
        </div>
      </td>
    `;
  }

  return `<td class="value-cell classic-empty"><div class="cell-pad"></div></td>`;
}

function renderTotalCell(row, total) {
  if (row.kind === "labels") {
    return `
      <td class="value-cell classic-label">
        <div class="cell-pad">${DOC_ID_VALUES.total}</div>
      </td>
    `;
  }

  if (row.kind === "text-input") {
    return `<td class="value-cell classic-total"><div class="cell-pad"></div></td>`;
  }

  const value = total?.[row.key];
  const alignClass = "align-right";
  return `
    <td class="value-cell classic-total">
      <div class="cell-pad ${alignClass}">
        <span class="readonly-value ${alignClass}">${formatValue(value, row.decimals)}</span>
      </div>
    </td>
  `;
}

function renderTargetCell(row) {
  if (row.kind === "labels") {
    return `
      <td class="value-cell classic-label classic-target">
        <div class="cell-pad">${DOC_ID_VALUES.target}</div>
      </td>
    `;
  }

  if (row.key === "beername") {
    return `
      <td class="value-cell classic-target">
        <div class="cell-pad align-left">
          <span class="readonly-value align-left">for blending</span>
        </div>
      </td>
    `;
  }

  if (row.kind === "number-input" && row.target) {
    const value = state.target[row.key] ?? "";
    return `
      <td class="value-cell classic-target">
        <div class="cell-pad">
        <input
          class="matrix-input classic-target-input"
          inputmode="decimal"
          data-target="${row.key}"
          value="${escapeAttribute(value)}"
        >
        </div>
      </td>
    `;
  }

  if (row.key === "hl") {
    return `
      <td class="value-cell classic-target">
        <div class="cell-pad">
          <span class="readonly-value">Variable</span>
        </div>
      </td>
    `;
  }

  return `
    <td class="value-cell classic-target">
      <div class="cell-pad"></div>
    </td>
  `;
}

function attachInputs() {
  for (const input of bodyElement.querySelectorAll("[data-row]")) {
    input.addEventListener("input", (event) => {
      const index = Number.parseInt(event.target.dataset.index, 10);
      const row = event.target.dataset.row;
      state.beers[index][row] = event.target.value;
      render();
    });
  }

  for (const input of bodyElement.querySelectorAll("[data-target]")) {
    input.addEventListener("input", (event) => {
      state.target[event.target.dataset.target] = event.target.value;
      render();
    });
  }

  for (const radio of bodyElement.querySelectorAll("input[type='radio'][name='variable-component']")) {
    radio.addEventListener("change", (event) => {
      state.variableIndex = Number.parseInt(event.target.value, 10);
      render("Updated variable volume column.", "success");
    });
  }
}

function calculateState() {
  const beers = state.beers.map((beer) => calculateBeer(beer));
  const messages = [];
  let level = "success";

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

  if (activeBlendBeers.length === 0) {
    messages.push("Add hl beer to one or more columns to activate blend totals.");
    level = "warn";
  }

  return { beers, total, messages, level };
}

function calculateBeer(beer) {
  const er = parseMaybeNumber(beer.er);
  const amas = parseMaybeNumber(beer.amas);
  const hl = parseMaybeNumber(beer.hl);
  const color = parseMaybeNumber(beer.color);
  const bitterness = parseMaybeNumber(beer.bitterness);

  const result = {
    beername: beer.beername ?? "",
    er,
    amas,
    hl,
    color,
    bitterness,
  };

  if (!Number.isFinite(er) || !Number.isFinite(amas)) {
    return result;
  }

  const oe = ((2.0665 * amas + er) * 100) / (100 + 1.0665 * amas);
  const sga = alcoholMassToSga(amas);
  const sge = extractToSge(er);
  const sgBeer = Number.isFinite(sga) && Number.isFinite(sge) ? sge + sga - 1 : null;
  const ea = Number.isFinite(sgBeer) ? sgBeerToApparentExtract(sgBeer) : null;
  const rdfAsbc = (100 * (oe - er)) / (oe * (1 - 0.005161 * er));
  const rdfClassic = (100 * (oe - er)) / oe;
  const adf = Number.isFinite(ea) ? (100 * (oe - ea)) / oe : null;
  const avol = Number.isFinite(sgBeer) ? (amas * sgBeer) / 0.791 : null;
  const tmxd = 4.0 - 0.65 * er + 0.24 * amas;
  const frzp = -0.2 - 0.42 * amas - 0.04 * oe;
  const calval = Number.isFinite(sgBeer) ? sgBeer * (7 * amas + 3.5 * er) : null;
  const energy = Number.isFinite(sgBeer) ? sgBeer * (29 * amas + 15 * er) : null;

  Object.assign(result, {
    oe,
    ea,
    rdf_asbc: rdfAsbc,
    rdf_classic: rdfClassic,
    adf,
    avol,
    sga,
    sge,
    sg_beer: sgBeer,
    tmxd,
    frzp,
    calval,
    energy,
  });

  if (Number.isFinite(hl) && hl > 0 && Number.isFinite(sgBeer)) {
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
  const base = calculateBeer({
    beername: "",
    er: String(er),
    amas: String(amas),
    hl: "",
    color: "",
    bitterness: "",
  });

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
      message: "The selected variable column needs ER% and A%mas before target solving can run.",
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
    const candidateBeer = calculateBeer({
      ...variableBeerState,
      hl: String(candidateHl),
    });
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
  const upperIndex = Math.min(Math.ceil(amas), OIML_DENSITY_BY_ALCOHOL_MASS.length - 1);
  const fraction = amas - lowerIndex;
  const lowerDensity = OIML_DENSITY_BY_ALCOHOL_MASS[lowerIndex];
  const upperDensity = OIML_DENSITY_BY_ALCOHOL_MASS[upperIndex];
  const density = lowerDensity + (upperDensity - lowerDensity) * fraction;
  return density / WATER_DENSITY_20C;
}

function extractToSge(er) {
  const a = 202.414;
  const b = -662.649;
  const c = 460.234 + er;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) {
    return null;
  }
  const root = (-b - Math.sqrt(discriminant)) / (2 * a);
  return root > 1 ? root : null;
}

function sgBeerToApparentExtract(sgBeer) {
  return -463.37 + 668.72 * sgBeer - 205.35 * sgBeer * sgBeer;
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

function sum(values) {
  return values.reduce((total, value) => total + (Number.isFinite(value) ? value : 0), 0);
}
