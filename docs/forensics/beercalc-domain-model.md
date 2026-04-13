# BeerCalc Domain Model Draft

Issue: `#1`

This document turns the legacy ASP screen into an engine-first domain model that
can later back a ChatGPT tool, API, or web UI without inheriting the original
page structure.

## Design goal

The modern implementation should model beer analysis and blending as domain
objects plus deterministic transformations.

The interface should ask for domain inputs. It should not reproduce the ASP form
field names or coupling unless that is required for migration tooling.

## Proposed entities

### `BeerAnalysisInput`

Represents user-supplied known values for one beer or liquid component.

Suggested fields:
- `sample_name: str | None`
- `original_extract_plato: float | None`
- `real_extract_pct_mass: float | None`
- `apparent_extract_pct_mass: float | None`
- `real_degree_fermentation_asbc: float | None`
- `real_degree_fermentation_classic: float | None`
- `apparent_degree_fermentation: float | None`
- `alcohol_pct_mass: float | None`
- `alcohol_pct_volume: float | None`
- `specific_gravity_alcohol: float | None`
- `specific_gravity_extract: float | None`
- `specific_gravity_beer: float | None`
- `temperature_max_density_c: float | None`
- `freezing_point_c: float | None`
- `calorific_value_kcal_per_100ml: float | None`
- `energy_kj_per_100ml: float | None`
- `bod5_g_per_l: float | None`
- `volume_hl: float | None`
- `color_value: float | None`
- `bitterness_value: float | None`

### `BeerAnalysisResult`

Represents a normalized calculated composition for one component.

Suggested fields:
- all fields from `BeerAnalysisInput`
- `kg_beer: float | None`
- `kg_original_extract: float | None`
- `kg_real_extract: float | None`
- `kg_alcohol: float | None`
- `kg_bod5: float | None`
- `known_inputs: list[str]`
- `derived_fields: list[str]`
- `warnings: list[str]`

### `BlendComponent`

Represents one source liquid in a blend.

Suggested fields:
- `analysis: BeerAnalysisInput`
- `variable_volume: bool`

Constraint:
- at most one component should be marked as variable for target solving

### `BlendTarget`

Represents a requested total-blend target.

Suggested fields:
- `property_name: str`
- `target_value: float`

Examples:
- `alcohol_pct_mass = 2.99`
- `original_extract_plato = 12.5`
- `bitterness_value = 18.0`

### `BlendResult`

Represents the solved blend.

Suggested fields:
- `components: list[BeerAnalysisResult]`
- `total_blend: BeerAnalysisResult`
- `solved_variable_component_index: int | None`
- `solved_variable_volume_hl: float | None`
- `target: BlendTarget | None`
- `warnings: list[str]`

## Proposed engine modules

### `formulae`

Owns direct equations published by the legacy site:
- Balling formula
- fermentation formulas
- alcohol by volume
- TMXD
- FRZP
- calorific value
- energy
- any recovered mass formulas

### `tables`

Owns:
- sugar table storage
- alcohol table storage
- interpolation routines
- inverse lookup routines

This module should be isolated because the lookup tables are a separate forensic
artifact with their own provenance and validation burden.

### `solver`

Owns:
- resolving a complete beer analysis from any valid pair of known values
- rejecting unsupported or ambiguous input combinations
- enforcing deterministic selection of solution paths

### `blend`

Owns:
- weighted blend composition
- target solving for one variable volume
- batch mass calculations
- weighted color and bitterness calculations

## Input-policy recommendation

The legacy calculator appears to accept many possible pairs of known values.
That flexibility should be preserved, but the modern engine should make the
input contract explicit.

Recommended API shape:
- accept a sparse `BeerAnalysisInput`
- require exactly 2 primary composition inputs for the first implementation
- reject unsupported input combinations with a clear error
- add more pair-solvers only after they are validated against the legacy site

This is intentionally narrower than the legacy UI. It keeps the first modern
implementation testable.

## ChatGPT tool shape

If the end product becomes a ChatGPT bot, the bot should call structured tools
rather than perform calculations in prompt text.

Recommended tool boundaries:
- `calculate_beer_analysis`
- `calculate_blend`
- `solve_blend_target`

Each tool should:
- accept structured JSON input
- return structured values plus any warnings
- include which fields were derived
- fail clearly on unsupported combinations

## Unresolved modeling decisions

1. Whether the first engine version should support all valid legacy input pairs
   or only a subset anchored on `ER% + A%mas`.
2. Whether color and bitterness should remain unit-agnostic like the legacy
   site, or use explicit unit tags.
3. Whether batch mass calculations should live inside `BeerAnalysisResult` or a
   separate `BatchResult`.
4. Whether blend solving should be property-generic or start with one target
   property at a time.
