# json-renderers-run-instructions-steps-single

[![npm version](https://img.shields.io/npm/v/json-renderers-run-instructions-steps-single.svg)](https://www.npmjs.com/package/json-renderers-run-instructions-steps-single)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/json-renderers-run-instructions-steps-single/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-renderers-run-instructions-steps-single)

Atomic single-step instruction executor for the KeshavSoft JSON renderer pipeline.

---

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/json-renderers-run-instructions-steps-single/](https://keshavsoft.github.io/json-renderers-run-instructions-steps-single/)
- **npm:** [https://www.npmjs.com/package/json-renderers-run-instructions-steps-single](https://www.npmjs.com/package/json-renderers-run-instructions-steps-single)
- **GitHub:** [https://github.com/keshavsoft/json-renderers-run-instructions-steps-single](https://github.com/keshavsoft/json-renderers-run-instructions-steps-single)

---

## The Story (`src/v5/`)

Each call executes **one** atomic instruction against `state = { base, data }` as a crisp 4-step sequence:

1. **`shouldSkip`** — evaluate optional `skipIf` guard.
2. **`readSource`** — query values from `state` via `jsonpathly` (or apply static instructions when `step.func === null`).
3. **`buildResult`** — transform values using templates from [`declarative-spec`](https://www.npmjs.com/package/declarative-spec) and the `json-transformer-funcs-*` packages (`applyTemplate`, `fromCollection`, `rowOnColumn`, `columnOnRow`).
4. **`writeResult`** — push built node(s) into `destinationPath` inside `state.base`.

**What changed in `v5` (`1.5.1`):**
- In `src/v5/writeResult.js`, when `destinationPath` matches nothing **and `state.base` is an array** (`[]`), results are pushed directly into `state.base` instead of being silently dropped. This enables no-base definitions such as `table.bodyOnlyNoBase` to return pure `<tr>[]` rows directly.
- `src/v2/` through `src/v4/` are preserved untouched.

---

## Install

```bash
npm install json-renderers-run-instructions-steps-single
```

## Usage

```javascript
import runStep from "json-renderers-run-instructions-steps-single";

// With a base canvas object (writes to destinationPath)
runStep(step, { base, data }, false);

// With an empty array base (v5+ pushes built nodes straight into base)
const rows = [];
runStep(buildBodyStep, { base: rows, data }, false);
```

---

## Structure (`src/v5/`)

```text
src/
├── index.js                # Re-exports ./v5/index.js
├── v2/ .. v4/              # Preserved versions
└── v5/
    ├── index.js            # runStep orchestrator (skip -> read -> build -> write)
    ├── shouldSkip.js       # Optional skipIf check
    ├── applyStaticInstruction.js
    ├── readSource.js       # jsonpathly queries
    ├── buildResult.js      # Calls primitive / 1D / 2D transformers
    ├── writeResult.js      # Writes to destinationPath (or array state.base fallback)
    └── registerGlobal/     # Registers browser global
```

## Ecosystem

- [`json-renderers-run-instructions-steps`](https://www.npmjs.com/package/json-renderers-run-instructions-steps) — ordered single/multi step executor
- [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions) — high-level definition runner
- [`declarative-spec`](https://www.npmjs.com/package/declarative-spec) — reusable node templates
- [`json-transformer-funcs-primitive`](https://www.npmjs.com/package/json-transformer-funcs-primitive) · [`one-dimension`](https://www.npmjs.com/package/json-transformer-funcs-one-dimension) · [`two-dimensions`](https://www.npmjs.com/package/json-transformer-funcs-two-dimensions)

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)
