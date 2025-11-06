export const THEMES = [
  "cozy corner",
  "natural light",
  "soft minimal",
  "warm modern",
  "simple studio"
];

export const PALETTES: string[][] = [
  ["beige", "white", "olive green"],
  ["gray", "light blue", "white"],
  ["cream", "brown", "soft pink"],
  ["sage green", "sand", "ivory"],
  ["navy blue", "light wood", "white"]
];

export const LIGHTING = [
  "table lamp",
  "ceiling light",
  "string lights",
  "desk lamp",
  "natural sunlight"
];

export const FURNITURE = [
  "wooden chair",
  "simple desk",
  "comfy sofa",
  "bookshelf",
  "coffee table",
  "bedside table"
];

export const ACCENTS = [
  "plant in a pot",
  "framed photo",
  "soft blanket",
  "candle",
  "small rug"
];

export const VIBES = [
  "calm and tidy",
  "bright and happy",
  "warm and welcoming",
  "creative and focused",
  "simple and relaxed"
];

export function pick<T>(array: T[]): T {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

export function sample<T>(array: T[], count: number): T[] {
  const results: T[] = [];
  const available = [...array];

  while (results.length < count && available.length > 0) {
    const randomIndex = Math.floor(Math.random() * available.length);
    const [item] = available.splice(randomIndex, 1);
    results.push(item);
  }

  return results;
}
