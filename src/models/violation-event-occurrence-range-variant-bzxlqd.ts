import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViolationEventOccurrenceRangeVariantBzxlqd = {
  startTime: Date;
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventOccurrenceRangeVariantBzxlqdSchema: Schema<ViolationEventOccurrenceRangeVariantBzxlqd> =
  s.object<ViolationEventOccurrenceRangeVariantBzxlqd>(
    {
      startTime: s.dateTime(),
      endTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
