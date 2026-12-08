import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ThingIndexingMode = {
  Off: "OFF",
  Registry: "REGISTRY",
  RegistryAndShadow: "REGISTRY_AND_SHADOW",
} as const;
export type ThingIndexingMode = (typeof ThingIndexingMode)[keyof typeof ThingIndexingMode] | (string & {});

export const thingIndexingModeSchema: EnumSchema<ThingIndexingMode> =
  s.enumOf<ThingIndexingMode>(ThingIndexingMode);
