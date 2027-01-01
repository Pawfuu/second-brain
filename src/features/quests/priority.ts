export function isValidPriority(value: number): boolean {
  // TypeScript's number type also accepts fractions, so check for whole numbers.
  if (Number.isInteger(value) && value >= 1 && value <= 4) {
    return true;
  } else {
    return false;
  }
}
