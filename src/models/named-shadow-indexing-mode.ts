import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NamedShadowIndexingMode = {
  Off: "OFF",
  On: "ON",
} as const;
export type NamedShadowIndexingMode =
  | (typeof NamedShadowIndexingMode)[keyof typeof NamedShadowIndexingMode]
  | (string & {});

export const namedShadowIndexingModeSchema: EnumSchema<NamedShadowIndexingMode> =
  s.enumOf<NamedShadowIndexingMode>(NamedShadowIndexingMode);
