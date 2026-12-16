#!/usr/bin/env node
import {
  calculateCompatibilityMatrix,
  calculatePersonalMatrix,
} from '../src/index.mjs';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage:
  destiny-matrix <YYYY-MM-DD>                 Personal Matrix of Destiny chart
  destiny-matrix <YYYY-MM-DD> <YYYY-MM-DD>    Couple Compatibility Matrix

Interactive visual chart & full 22-Arcana guide:
  https://destinymatrixguide.com`);
  process.exit(0);
}

if (args.length === 1) {
  console.log(JSON.stringify(calculatePersonalMatrix(args[0]), null, 2));
} else {
  console.log(
    JSON.stringify(calculateCompatibilityMatrix(args[0], args[1]), null, 2)
  );
}
