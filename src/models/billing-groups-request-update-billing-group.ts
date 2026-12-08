import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupPropertiesInternalSchema,
  billingGroupPropertiesSchema,
  type BillingGroupProperties,
} from "./billing-group-properties.js";

export type BillingGroupsRequestUpdateBillingGroup = {
  /** The properties of a billing group. */
  billingGroupProperties: BillingGroupProperties;
  /**
   * The expected version of the billing group. If the version of the billing group does not match
   * the expected version specified in the request, the <code>UpdateBillingGroup</code> request is
   * rejected with a <code>VersionConflictException</code>.
   */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingGroupsRequestUpdateBillingGroupProperties: s.Shape<BillingGroupsRequestUpdateBillingGroup> = {
  billingGroupProperties: billingGroupPropertiesInternalSchema,
  expectedVersion: s.optional(s.int()),
};

export const billingGroupsRequestUpdateBillingGroupInternalSchema: Schema<BillingGroupsRequestUpdateBillingGroup> =
  s.object<BillingGroupsRequestUpdateBillingGroup>(billingGroupsRequestUpdateBillingGroupProperties, {
    additionalProperties: s.json(),
  });

export const billingGroupsRequestUpdateBillingGroupSchema: Schema<BillingGroupsRequestUpdateBillingGroup> =
  s.lazySchema(() =>
    s.object<BillingGroupsRequestUpdateBillingGroup>(
      {
        ...billingGroupsRequestUpdateBillingGroupProperties,
        billingGroupProperties: billingGroupPropertiesSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
