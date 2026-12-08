import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Specifies the time period of which violation events occurred between. */
export type ViolationEventOccurrenceRange = {
  startTime: Date;
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventOccurrenceRangeSchema: Schema<ViolationEventOccurrenceRange> =
  s.object<ViolationEventOccurrenceRange>(
    {
      startTime: s.dateTime(),
      endTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
