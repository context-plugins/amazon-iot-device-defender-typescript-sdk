import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  otaUpdateSummaryInternalSchema,
  otaUpdateSummarySchema,
  type OtaUpdateSummary,
} from "./ota-update-summary.js";

export type ListOtaUpdatesResponse = {
  otaUpdates?: OtaUpdateSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listOtaUpdatesResponseProperties: s.Shape<ListOtaUpdatesResponse> = {
  otaUpdates: s.optional(s.array(s.lazy(() => otaUpdateSummaryInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listOtaUpdatesResponseInternalSchema: Schema<ListOtaUpdatesResponse> =
  s.object<ListOtaUpdatesResponse>(listOtaUpdatesResponseProperties, { additionalProperties: s.json() });

export const listOtaUpdatesResponseSchema: Schema<ListOtaUpdatesResponse> = s.lazySchema(() =>
  s.object<ListOtaUpdatesResponse>(
    {
      ...listOtaUpdatesResponseProperties,
      otaUpdates: s.optional(s.array(s.lazy(() => otaUpdateSummarySchema))),
    },
    { additionalProperties: s.json() },
  ),
);
