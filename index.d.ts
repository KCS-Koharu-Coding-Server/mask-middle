export interface MaskMiddleOptions {
  /** Number of characters to keep at the beginning. */
  start?: number;
  /** Number of characters to keep at the end. */
  end?: number;
  /** Character or string used to replace hidden characters. */
  mask?: string;
}

/**
 * Masks the middle of a string while preserving its beginning and ending.
 *
 * @example
 * maskMiddle("1234567890"); // "123****890"
 * maskMiddle("Koharu"); // "K****u"
 * maskMiddle("hello@example.com", { start: 2, end: 3 }); // "he************com"
 */
export default function maskMiddle(
  value: string | number,
  options?: MaskMiddleOptions
): string;
