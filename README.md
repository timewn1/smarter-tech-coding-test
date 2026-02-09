# Package Sorter — Robotic Dispatch Challenge

A TypeScript solution for **Smarter Technology**'s robotic automation factory: a function that dispatches packages to the correct stack based on volume and mass.

![Task overview](https://img.notionusercontent.com/s3/prod-files-secure%2F1eec7df9-d484-4330-b2c6-8078b2cdeb0e%2F65e82bd0-dfac-457f-af29-3727fce75c5e%2FUntitled.png/size/w=1420?exp=1770717574&sig=fIdNEQRZ4do4YjE5jji4Qj8e8jIDrzLvcKDbmJeqxCM&id=7541fdf1-c832-4358-b64b-6996e182f3de&table=block)

---

## Objective

Implement logic for a robotic arm that sorts packages into the correct stack:

- **STANDARD** — Normal handling
- **SPECIAL** — Requires manual or special handling
- **REJECTED** — Not accepted

---

## Rules

### When is a package **bulky**?

- Volume **(Width × Height × Length)** ≥ **1,000,000 cm³**, or  
- Any single dimension (width, height, or length) ≥ **150 cm**

### When is a package **heavy**?

- **Mass** ≥ **20 kg**

### Dispatch rules

| Stack       | Condition                                      |
|------------|-------------------------------------------------|
| **STANDARD** | Not bulky and not heavy                        |
| **SPECIAL**  | Bulky **or** heavy (but not both)              |
| **REJECTED** | **Both** bulky **and** heavy                   |

---

## Implementation

### Function signature

```ts
function sort(
  width: number,   // cm
  height: number,  // cm
  length: number,  // cm
  mass: number     // kg
): "STANDARD" | "SPECIAL" | "REJECTED"
```

### Logic summary

1. Compute volume and check bulky (volume ≥ 1M or any dimension ≥ 150 cm).
2. Check heavy (mass ≥ 20 kg).
3. If bulky **and** heavy → `"REJECTED"`.
4. Else if bulky **or** heavy → `"SPECIAL"`.
5. Else → `"STANDARD"`.

### Example outputs

| Dimensions (W × H × L) | Mass | Result    |
|------------------------|------|-----------|
| 10 × 10 × 10 cm       | 1 kg | STANDARD  |
| 100 × 100 × 100 cm    | 1 kg | SPECIAL   |
| 200 × 200 × 50 cm     | 40 kg| REJECTED  |

---

## Getting started

### Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **npm** (or yarn/pnpm)

### Install

```bash
npm install
```

### Run the demo

```bash
npm start
```

This runs the example cases and prints `STANDARD`, `SPECIAL`, and `REJECTED`.

### Run tests

```bash
npm test
```

Tests are written with [Vitest](https://vitest.dev/) in `src/sort.test.ts`.

---

## Project structure

```
├── src/
│   ├── index.ts      # Demo: runs sort() with sample inputs
│   ├── sort.ts       # sort(width, height, length, mass) implementation
│   └── sort.test.ts  # Vitest unit tests
├── package.json
├── tsconfig.json
└── README.md
```

---

## Tech stack

- **TypeScript** (ESM, strict)
- **tsx** — run TypeScript without a build step
- **Vitest** — unit testing

---

## Evaluation notes

This solution addresses:

- **Correct sorting logic** — Implements the given bulky/heavy and stack rules.
- **Code quality** — Typed, single-responsibility function, clear naming.
- **Edge cases** — Exact thresholds (e.g. volume = 1,000,000, dimension = 150, mass = 20) are included by design (`>=`).
- **Test coverage** — Unit tests for the core behavior; more cases can be added in `sort.test.ts`.