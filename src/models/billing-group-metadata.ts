import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Additional information about the billing group. */
export type BillingGroupMetadata = {
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupMetadataSchema: Schema<BillingGroupMetadata> = s.object<BillingGroupMetadata>(
  {
    creationDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
