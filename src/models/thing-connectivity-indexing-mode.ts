import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ThingConnectivityIndexingMode = {
  Off: "OFF",
  Status: "STATUS",
} as const;
export type ThingConnectivityIndexingMode =
  | (typeof ThingConnectivityIndexingMode)[keyof typeof ThingConnectivityIndexingMode]
  | (string & {});

export const thingConnectivityIndexingModeSchema: EnumSchema<ThingConnectivityIndexingMode> =
  s.enumOf<ThingConnectivityIndexingMode>(ThingConnectivityIndexingMode);
