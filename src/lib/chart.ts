/** Rounds a value up to a clean axis maximum (nice steps of 1, 2, 2.5 or 5 × 10ⁿ). */
export function niceMax(value: number, ticks = 4) {
  if (value <= 0) return ticks;
  const rough = value / ticks;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const candidates = [1, 2, 2.5, 5, 10];
  const step =
    (candidates.find((candidate) => candidate * magnitude >= rough) ?? 10) *
    magnitude;
  return step * ticks;
}

/** Indices of up to `count` evenly spaced labels, always including first and last. */
export function labelIndices(length: number, count = 5) {
  if (length <= 0) return [];
  if (length <= count) return Array.from({ length }, (_, i) => i);
  const indices = new Set<number>();
  for (let i = 0; i < count; i += 1) {
    indices.add(Math.round((i / (count - 1)) * (length - 1)));
  }
  return [...indices].sort((a, b) => a - b);
}
