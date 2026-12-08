import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The properties of a billing group. */
export type BillingGroupProperties = {
  billingGroupDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingGroupPropertiesProperties: s.Shape<BillingGroupProperties> = {
  billingGroupDescription: s.optional(s.string()),
};

export const billingGroupPropertiesInternalSchema: Schema<BillingGroupProperties> =
  s.object<BillingGroupProperties>(billingGroupPropertiesProperties, { additionalProperties: s.json() });

export const billingGroupPropertiesSchema: Schema<BillingGroupProperties> = s.lazySchema(() =>
  s.object<BillingGroupProperties>(
    {
      ...billingGroupPropertiesProperties,
      billingGroupDescription: s.optional(
        s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
