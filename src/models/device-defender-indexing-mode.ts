import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeviceDefenderIndexingMode = {
  Off: "OFF",
  Violations: "VIOLATIONS",
} as const;
export type DeviceDefenderIndexingMode =
  | (typeof DeviceDefenderIndexingMode)[keyof typeof DeviceDefenderIndexingMode]
  | (string & {});

export const deviceDefenderIndexingModeSchema: EnumSchema<DeviceDefenderIndexingMode> =
  s.enumOf<DeviceDefenderIndexingMode>(DeviceDefenderIndexingMode);
