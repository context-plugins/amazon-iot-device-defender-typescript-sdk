import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Specifies the time period of which violation events occurred between. */
export type ViolationEventOccurrenceRangeDetectMitigationactionsTasksRequest = {
  startTime?: Date;
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventOccurrenceRangeDetectMitigationactionsTasksRequestSchema: Schema<ViolationEventOccurrenceRangeDetectMitigationactionsTasksRequest> =
  s.object<ViolationEventOccurrenceRangeDetectMitigationactionsTasksRequest>(
    {
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
