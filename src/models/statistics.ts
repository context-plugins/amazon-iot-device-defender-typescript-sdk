import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A map of key-value pairs for all supported statistics. For issues with missing or unexpected
 * values for this API, consult <a
 * href="https://docs.aws.amazon.com/iot/latest/developerguide/fleet-indexing-troubleshooting.html">
 * Fleet indexing troubleshooting guide</a>.
 */
export type Statistics = {
  count?: number;
  average?: number;
  sum?: number;
  minimum?: number;
  maximum?: number;
  sumOfSquares?: number;
  variance?: number;
  stdDeviation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticsSchema: Schema<Statistics> = s.object<Statistics>(
  {
    count: s.optional(s.int()),
    average: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    sumOfSquares: s.optional(s.float64()),
    variance: s.optional(s.float64()),
    stdDeviation: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
