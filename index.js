/**
 * Masks the middle of a string while preserving its beginning and ending.
 *
 * @param {string | number} value Value to mask.
 * @param {{ start?: number, end?: number, mask?: string }} [options]
 * @returns {string}
 */
export default function maskMiddle(value, options = {}) {
  if (value === null || value === undefined) {
    throw new TypeError("Expected value to be a string or number.");
  }

  const text = String(value);
  const characters = Array.from(text);

  const start = options.start ?? Math.min(3, Math.max(0, Math.floor((characters.length - 1) / 3)));
  const end = options.end ?? start;
  const mask = options.mask ?? "*";

  if (!Number.isInteger(start) || start < 0) {
    throw new RangeError("options.start must be a non-negative integer.");
  }

  if (!Number.isInteger(end) || end < 0) {
    throw new RangeError("options.end must be a non-negative integer.");
  }

  if (typeof mask !== "string" || mask.length === 0) {
    throw new TypeError("options.mask must be a non-empty string.");
  }

  if (characters.length <= 2) {
    return text;
  }

  const hiddenLength = characters.length - start - end;

  if (hiddenLength <= 0) {
    return text;
  }

  return (
    characters.slice(0, start).join("") +
    mask.repeat(hiddenLength) +
    (end === 0 ? "" : characters.slice(-end).join(""))
  );
}
