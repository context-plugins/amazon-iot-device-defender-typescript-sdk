import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupPropertiesDescribeBillingGroupResponse = {
  billingGroupDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingGroupPropertiesDescribeBillingGroupResponseProperties: s.Shape<BillingGroupPropertiesDescribeBillingGroupResponse> =
  {
    billingGroupDescription: s.optional(s.string()),
  };

export const billingGroupPropertiesDescribeBillingGroupResponseInternalSchema: Schema<BillingGroupPropertiesDescribeBillingGroupResponse> =
  s.object<BillingGroupPropertiesDescribeBillingGroupResponse>(
    billingGroupPropertiesDescribeBillingGroupResponseProperties,
    { additionalProperties: s.json() },
  );

export const billingGroupPropertiesDescribeBillingGroupResponseSchema: Schema<BillingGroupPropertiesDescribeBillingGroupResponse> =
  s.lazySchema(() =>
    s.object<BillingGroupPropertiesDescribeBillingGroupResponse>(
      {
        ...billingGroupPropertiesDescribeBillingGroupResponseProperties,
        billingGroupDescription: s.optional(
          s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
