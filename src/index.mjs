/**
 * Destiny Matrix (Matrix of Destiny) — Pure 22-Arcana Calculation Engine
 * Zero external dependencies. MIT License.
 *
 * Interactive visual calculator & 22-Arcana guide:
 * https://destinymatrixguide.com
 */

/**
 * Reduces any positive integer to the 1..22 Major Arcana range by summing decimal digits
 * until the result is <= 22 (standard Natalia Ladini Destiny Matrix rule).
 */
export function reduceArcana(n) {
  let value = Math.abs(Math.trunc(Number(n)));
  if (!Number.isFinite(value) || value === 0) return 22;
  while (value > 22) {
    let sum = 0;
    let temp = value;
    while (temp > 0) {
      sum += temp % 10;
      temp = Math.floor(temp / 10);
    }
    value = sum;
  }
  return value === 0 ? 22 : value;
}

/**
 * Parses an ISO date string (YYYY-MM-DD) into validated { year, month, day }.
 */
export function parseBirthDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!match) {
    throw new Error(`Invalid ISO date "${isoDate}". Expected YYYY-MM-DD.`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() + 1 !== month ||
    check.getUTCDate() !== day
  ) {
    throw new Error(`Invalid calendar date "${isoDate}".`);
  }
  return { year, month, day };
}

function sumYearDigits(year) {
  return String(year)
    .split('')
    .reduce((acc, ch) => acc + Number(ch), 0);
}

/**
 * Computes a complete Personal Destiny Matrix chart from a Gregorian birth date (YYYY-MM-DD).
 */
export function calculatePersonalMatrix(isoDate) {
  const { year, month, day } = parseBirthDate(isoDate);

  // Personal Diamond Square (A: Birth Portrait, B: Spiritual Talent, C: Material Karma, D: Karmic Anchor, E: Comfort Zone)
  const A = reduceArcana(day);
  const B = reduceArcana(month);
  const C = reduceArcana(sumYearDigits(year));
  const D = reduceArcana(A + B + C);
  const E = reduceArcana(A + B + C + D);

  // Ancestral Diagonal Square (F, G, H, I)
  const F = reduceArcana(A + B);
  const G = reduceArcana(B + C);
  const H = reduceArcana(C + D);
  const I = reduceArcana(D + A);

  // Inner Personal & Ancestral Nodes
  const A1 = reduceArcana(A + E);
  const A2 = reduceArcana(A + A1);
  const B1 = reduceArcana(B + E);
  const B2 = reduceArcana(B + B1);
  const C1 = reduceArcana(C + E);
  const C2 = reduceArcana(C + C1);
  const D1 = reduceArcana(D + E);
  const D2 = reduceArcana(D + D1);

  // Karmic Tail (D1 - D2 - D)
  const karmicTail = {
    numbers: [D1, D2, D],
    code: `${D1}-${D2}-${D}`,
  };

  // Love & Money Balance Channel
  const M = reduceArcana(C1 + D1); // Balance bridge between Love & Money
  const L = reduceArcana(D1 + M); // Heart / Love resonance
  const K = reduceArcana(C1 + M); // Money channel focus

  const loveLine = { numbers: [D1, L, M] };
  const moneyLine = { numbers: [M, K, C1] };

  // Four Life Purposes
  const sky = reduceArcana(B + D);
  const earth = reduceArcana(A + C);
  const personalPurpose = reduceArcana(sky + earth);

  const maleLine = reduceArcana(F + H);
  const femaleLine = reduceArcana(G + I);
  const socialPurpose = reduceArcana(maleLine + femaleLine);

  const spiritualPurpose = reduceArcana(personalPurpose + socialPurpose);
  const planetaryPurpose = reduceArcana(socialPurpose + spiritualPurpose);

  // 7-Chakra Energy Table (Physics / Energy / Emotions)
  const chakras = [
    { id: 'sahasrara', name: 'Crown (Sahasrara)', physics: A, energy: B, emotions: reduceArcana(A + B) },
    { id: 'ajna', name: 'Third Eye (Ajna)', physics: A2, energy: B2, emotions: reduceArcana(A2 + B2) },
    { id: 'vishuddha', name: 'Throat (Vishuddha)', physics: A1, energy: B1, emotions: reduceArcana(A1 + B1) },
    { id: 'anahata', name: 'Heart (Anahata)', physics: reduceArcana(A1 + E), energy: reduceArcana(B1 + E), emotions: reduceArcana(reduceArcana(A1 + E) + reduceArcana(B1 + E)) },
    { id: 'manipura', name: 'Solar Plexus (Manipura)', physics: E, energy: E, emotions: reduceArcana(E + E) },
    { id: 'svadhisthana', name: 'Sacral (Svadhisthana)', physics: C1, energy: D1, emotions: reduceArcana(C1 + D1) },
    { id: 'muladhara', name: 'Root (Muladhara)', physics: C, energy: D, emotions: reduceArcana(C + D) },
  ];

  // Primary 0-79 Decade Milestones
  const ageMilestones = [
    { age: 0, arcana: A },
    { age: 10, arcana: F },
    { age: 20, arcana: B },
    { age: 30, arcana: G },
    { age: 40, arcana: C },
    { age: 50, arcana: H },
    { age: 60, arcana: D },
    { age: 70, arcana: I },
  ];

  return {
    birthDate: isoDate,
    nodes: { A, B, C, D, E, F, G, H, I, A1, A2, B1, B2, C1, C2, D1, D2, M, L, K },
    karmicTail,
    loveLine,
    moneyLine,
    purposes: {
      personal: personalPurpose,
      social: socialPurpose,
      spiritual: spiritualPurpose,
      planetary: planetaryPurpose,
    },
    chakras,
    ageMilestones,
  };
}

/**
 * Computes a Couple Compatibility Matrix by combining two Personal Matrices node-by-node.
 */
export function calculateCompatibilityMatrix(isoDateA, isoDateB) {
  const chartA = calculatePersonalMatrix(isoDateA);
  const chartB = calculatePersonalMatrix(isoDateB);

  const A = reduceArcana(chartA.nodes.A + chartB.nodes.A);
  const B = reduceArcana(chartA.nodes.B + chartB.nodes.B);
  const C = reduceArcana(chartA.nodes.C + chartB.nodes.C);
  const D = reduceArcana(chartA.nodes.D + chartB.nodes.D);
  const E = reduceArcana(A + B + C + D);

  const F = reduceArcana(chartA.nodes.F + chartB.nodes.F);
  const G = reduceArcana(chartA.nodes.G + chartB.nodes.G);
  const H = reduceArcana(chartA.nodes.H + chartB.nodes.H);
  const I = reduceArcana(chartA.nodes.I + chartB.nodes.I);

  const C1 = reduceArcana(C + E);
  const D1 = reduceArcana(D + E);
  const D2 = reduceArcana(D + D1);
  const M = reduceArcana(C1 + D1);
  const L = reduceArcana(D1 + M);
  const K = reduceArcana(C1 + M);

  return {
    partnerA: isoDateA,
    partnerB: isoDateB,
    nodes: { A, B, C, D, E, F, G, H, I, C1, D1, D2, M, L, K },
    coupleCenter: E,
    karmicMirror: { numbers: [D1, D2, D], code: `${D1}-${D2}-${D}` },
    sharedLoveLine: [D1, L, M],
    sharedMoneyLine: [M, K, C1],
  };
}
