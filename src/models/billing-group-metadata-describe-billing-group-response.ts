import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupMetadataDescribeBillingGroupResponse = {
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupMetadataDescribeBillingGroupResponseSchema: Schema<BillingGroupMetadataDescribeBillingGroupResponse> =
  s.object<BillingGroupMetadataDescribeBillingGroupResponse>(
    {
      creationDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
