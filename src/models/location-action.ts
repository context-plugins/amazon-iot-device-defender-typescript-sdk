import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timestampWithValueWithOptionalUnitSchema,
  type TimestampWithValueWithOptionalUnit,
} from "./timestamp-with-value-with-optional-unit.js";

/**
 * The Amazon Location rule action sends device location updates from an MQTT message to an Amazon
 * Location tracker resource.
 */
export type LocationAction = {
  roleArn: string;
  trackerName: string;
  deviceId: string;
  timestamp?: TimestampWithValueWithOptionalUnit;
  latitude: string;
  longitude: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationActionSchema: Schema<LocationAction> = s.object<LocationAction>(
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
