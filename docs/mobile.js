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

const GROUPS = {
  core: [
    ["OE%P", "oe", "%P", 8],
    ["ER%", "er", "%P", 2],
    ["EA%", "ea", "%P", 8],
    ["A%mas", "amas", "g/100 g", 2],
    ["A%vol", "avol", "ml/100 ml", 8],
    ["BOD5", "bod5", "g/liter", 8],
  ],
  gravity: [
    ["SGA", "sga", "", 8],
    ["SGE", "sge", "", 8],
    ["SGBeer", "sg_beer", "", 8],
    ["RDF%ASBC", "rdf_asbc", "%", 8],
    ["RDF%Classic", "rdf_classic", "%", 8],
    ["ADF%", "adf", "%", 8],
  ],
  thermal: [
    ["TMXD°", "tmxd", "°C", 8],
    ["FRZP°", "frzp", "°C", 8],
    ["CalVal", "calval", "kCal/100 ml", 8],
    ["Energy", "energy", "kJ/100 ml", 8],
  ],
  mass: [
    ["hl beer", "hl", "hl", 4],
    ["kgBeer", "kg_beer", "kg", 4],
    ["kgOE", "kg_oe", "kg", 4],
    ["kgER", "kg_er", "kg", 4],
    ["kgAlcohol", "kg_alcohol", "kg", 4],
    ["kgBOD5", "kg_bod5", "kg", 4],
  ],
};

const elements = {
  beername: document.getElementById("beername"),
  er: document.getElementById("er"),
  amas: document.getElementById("amas"),
  hl: document.getElementById("hl"),
  color: document.getElementById("color"),
  bitterness: document.getElementById("bitterness"),
  status: document.getElementById("status-message"),
  core: document.getElementById("core-metrics"),
  gravity: document.getElementById("gravity-metrics"),
  thermal: document.getElementById("thermal-metrics"),
  mass: document.getElementById("mass-metrics"),
  extra: document.getElementById("extra-metrics"),
};

document.getElementById("calculate-button").addEventListener("click", () => render());
document.getElementById("clear-button").addEventListener("click", () => {
  elements.beername.value = "";
  elements.er.value = "";
  elements.amas.value = "";
  elements.hl.value = "";
  elements.color.value = "";
  elements.bitterness.value = "";
  render("Cleared all inputs.", "success");
});
document.getElementById("preset-button").addEventListener("click", () => {
  elements.beername.value = "Reference beer";
  elements.er.value = "4.56";
  elements.amas.value = "3.45";
  elements.hl.value = "100";
  elements.color.value = "20";
  elements.bitterness.value = "30";
  render("Loaded the standard single-beer example.", "success");
});

render();

function render(message = "", variant = "") {
  const result = calculateBeer({
    beername: elements.beername.value,
    er: elements.er.value,
    amas: elements.amas.value,
    hl: elements.hl.value,
    color: elements.color.value,
    bitterness: elements.bitterness.value,
  });

  renderGroup(elements.core, GROUPS.core, result);
  renderGroup(elements.gravity, GROUPS.gravity, result);
  renderGroup(elements.thermal, GROUPS.thermal, result);
  renderGroup(elements.mass, GROUPS.mass, result);
  renderGroup(elements.extra, [
    ["Color", "color", "Input", 4],
    ["Bitterness", "bitterness", "Input", 4],
  ], result);

  if (message) {
    setStatus(message, variant);
    return;
  }

  if (!Number.isFinite(result.er) || !Number.isFinite(result.amas)) {
    setStatus("Enter ER% and A%mas to calculate the single-beer view.", "warn");
    return;
  }

  if (!Number.isFinite(result.hl)) {
    setStatus("Core beer analysis is shown. Add hl beer to unlock the batch mass cards.", "success");
    return;
  }

  setStatus("Single-beer analysis calculated from the verified legacy path.", "success");
}

function renderGroup(container, descriptors, result) {
  container.innerHTML = descriptors
    .map(([label, key, unit, decimals]) => renderMetric(label, key, unit, decimals, result[key]))
    .join("");
}

function renderMetric(label, key, unit, decimals, value) {
  const empty = !Number.isFinite(value);
  return `
    <article class="metric-card ${empty ? "empty" : ""}" data-key="${key}">
      <span class="metric-label">${label}</span>
      <span class="metric-value">${empty ? "Not available" : value.toFixed(decimals)}</span>
      <span class="metric-unit">${unit || "Derived"}</span>
    </article>
  `;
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
  const tmxd = 4 - 0.65 * er + 0.24 * amas;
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

function setStatus(message, variant) {
  elements.status.textContent = message;
  if (variant) {
    elements.status.dataset.variant = variant;
  } else {
    delete elements.status.dataset.variant;
  }
}
