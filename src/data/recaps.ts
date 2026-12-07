import type { Recap } from "./recap-types";
import { infinityRecaps } from "./recaps-infinity";
import { multiverseRecaps } from "./recaps-multiverse";

export const recaps: Record<string, Recap> = { ...infinityRecaps, ...multiverseRecaps };
