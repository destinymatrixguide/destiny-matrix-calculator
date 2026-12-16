# Destiny Matrix Calculator (22 Major Arcana Engine)

A clean, zero-dependency JavaScript/ESM calculation library, CLI, and 5-language 22-Arcana dataset for the **Matrix of Destiny** (Natalia Ladini 22-Arcana octagram method).

> **Try the free interactive visual octagram online (no sign-up required):**
> - **English:** [Destiny Matrix Chart Calculator](https://destinymatrixguide.com/)
> - **Español:** [Calculadora de la Matriz del Destino](https://destinymatrixguide.com/es)
> - **Português:** [Calculadora da Matriz do Destino](https://destinymatrixguide.com/pt)
> - **Italiano:** [Calcolatore della Matrice del Destino](https://destinymatrixguide.com/it)
> - **Polski:** [Kalkulator Matrycy Losu](https://destinymatrixguide.com/pl)

---

## What It Calculates

Given any Gregorian birth date (`YYYY-MM-DD`), the engine deterministically calculates:

- **Personal Diamond Square (`A, B, C, D, E`)**: Birth Portrait, Spiritual Talent, Material Karma, Karmic Anchor, and Soul Comfort Zone
- **Ancestral Diagonal Square (`F, G, H, I`)**: Paternal and maternal lineage nodes
- **Karmic Tail Triad (`D1–D2–D`)**: Three-arcana karmic program code
- **Love Line & Money Line (`D1–L–M` & `M–K–C1`)**: Relationship resonance, balance bridge, and prosperity channel
- **4 Life Purposes**: Personal (ages 20–40), Social (ages 40–60), Spiritual (60+), and Planetary
- **7-Chakra Energy Table**: Physics, Energy, and Emotions across all 7 chakras
- **0–79 Year Cycle Milestones**: Octagram decade energies
- **Couple Compatibility Matrix**: Node-by-node synthesis for two birth dates

---

## Quick Start

### JavaScript / Node.js (ESM)

```js
import {
  calculatePersonalMatrix,
  calculateCompatibilityMatrix,
} from './src/index.mjs';

const chart = calculatePersonalMatrix('1994-06-15');
console.log(chart.nodes.E);      // 7 (The Chariot — Soul Comfort Zone)
console.log(chart.karmicTail);   // { numbers: [15, 5, 8], code: '15-5-8' }
console.log(chart.loveLine);     // Love Line triad
console.log(chart.moneyLine);    // Money Line triad

const couple = calculateCompatibilityMatrix('1991-03-08', '1993-09-19');
console.log(couple.coupleCenter);
```

### Command Line (CLI)

```bash
node ./bin/cli.mjs 1994-06-15
node ./bin/cli.mjs 1991-03-08 1993-09-19
```

---

## Core Formula Reference (22-Arcana Reduction)

Every number in the Matrix of Destiny maps to the 22 Major Arcana (`1` through `22`, where `22` represents **The Fool**, `8` is **Justice**, and `11` is **Strength**):

1. If a number is `<= 22`, keep it as-is.
2. If a number is `> 22`, sum its decimal digits repeatedly until the value is `<= 22`.
   - Example: Birth year `1994` → `1 + 9 + 9 + 4 = 23` → `2 + 3 = 5` (The Hierophant).
3. Personal square vertices:
   - `A = reduce(day)`
   - `B = reduce(month)`
   - `C = reduce(sumDigits(year))`
   - `D = reduce(A + B + C)`
   - `E = reduce(A + B + C + D)`

For a visual step-by-step breakdown of every axis, see the full interactive guides:
- [How to Read a Destiny Matrix Chart](https://destinymatrixguide.com/how-to-read-destiny-matrix-chart)
- [Karmic Tail Calculator & Meaning](https://destinymatrixguide.com/karmic-tail)
- [Love & Money Line Guide](https://destinymatrixguide.com/love-and-money-line)
- [Couple Compatibility Matrix](https://destinymatrixguide.com/compatibility-matrix)
- [All 22 Arcana Energies Reference](https://destinymatrixguide.com/22-energies)

---

## 5-Language 22-Arcana Dataset

[`data/arcana-22.json`](./data/arcana-22.json) ships all 22 Major Arcana names in **English, Spanish, Portuguese, Italian, and Polish** along with concise core themes.

## License

MIT
