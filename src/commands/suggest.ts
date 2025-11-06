import { ACCENTS, FURNITURE, LIGHTING, PALETTES, THEMES, VIBES, pick, sample } from "../data";
import { MoodRoom } from "../types";

export function buildSuggestion(name = "nameless room"): Omit<MoodRoom, "id" | "createdAt"> {
  return {
    name,
    theme: pick(THEMES),
    palette: pick(PALETTES),
    lighting: pick(LIGHTING),
    furniture: sample(FURNITURE, 2),
    accent: pick(ACCENTS),
    vibe: pick(VIBES)
  };
}

export function printSuggestion(s: Omit<MoodRoom, "id" | "createdAt">) {
  const palette = s.palette.join(", ");
  const furn = s.furniture.join(" + ");
  console.log(`\n mood.space suggestion ✨
  
    name:   ${s.name}
    theme:  ${s.theme}
    palette:${palette}
    light:  ${s.lighting}
    furniture:  ${furn}
    accent: ${s.accent}
    vibe:   ${s.vibe}\n`);
}
