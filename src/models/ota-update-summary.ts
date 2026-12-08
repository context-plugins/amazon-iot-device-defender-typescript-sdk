import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An OTA update summary. */
export type OtaUpdateSummary = {
  otaUpdateId?: string;
  otaUpdateArn?: string;
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const otaUpdateSummaryProperties: s.Shape<OtaUpdateSummary> = {
  otaUpdateId: s.optional(s.string()),
  otaUpdateArn: s.optional(s.string()),
  creationDate: s.optional(s.dateTime()),
};

export const otaUpdateSummaryInternalSchema: Schema<OtaUpdateSummary> = s.object<OtaUpdateSummary>(
  otaUpdateSummaryProperties,
  { additionalProperties: s.json() },
);

export const otaUpdateSummarySchema: Schema<OtaUpdateSummary> = s.lazySchema(() =>
  s.object<OtaUpdateSummary>(
    {
      ...otaUpdateSummaryProperties,
      otaUpdateId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
