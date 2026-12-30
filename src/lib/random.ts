import { randomIntRange } from './password';

export function randomNumbers(options: {
  min: number;
  max: number;
  count: number;
  unique: boolean;
  sort: boolean;
}): number[] {
  const { min, max, count, unique, sort } = options;

  let actualMin = min;
  let actualMax = max;

  if (actualMin > actualMax) {
    [actualMin, actualMax] = [actualMax, actualMin];
  }

  const range = actualMax - actualMin + 1;

  if (unique) {
    if (count > range) {
      return [];
    }
    const available = new Set<number>();
    for (let i = actualMin; i <= actualMax; i++) {
      available.add(i);
    }
    const result: number[] = [];
    while (result.length < count && available.size > 0) {
      const arr = Array.from(available);
      const idx = randomIntRange(0, arr.length - 1);
      result.push(arr[idx]);
      available.delete(arr[idx]);
    }
    if (sort) {
      result.sort((a, b) => a - b);
    }
    return result;
  }

  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    result.push(randomIntRange(actualMin, actualMax));
  }
  if (sort) {
    result.sort((a, b) => a - b);
  }
  return result;
}
