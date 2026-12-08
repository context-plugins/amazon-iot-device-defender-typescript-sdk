import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timestampWithValueWithOptionalUnitSchema,
  type TimestampWithValueWithOptionalUnit,
} from "./timestamp-with-value-with-optional-unit.js";

export type Location = {
  roleArn: string;
  trackerName: string;
  deviceId: string;
  timestamp?: TimestampWithValueWithOptionalUnit;
  latitude: string;
  longitude: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationSchema: Schema<Location> = s.object<Location>(
  {
    roleArn: s.string(),
    trackerName: s.string(),
    deviceId: s.string(),
    timestamp: s.optional(s.lazy(() => timestampWithValueWithOptionalUnitSchema)),
    latitude: s.string(),
    longitude: s.string(),
  },
  { additionalProperties: s.json() },
);
