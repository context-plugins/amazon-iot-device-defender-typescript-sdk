import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupMetadataDescribeBillingGroupResponseSchema,
  type BillingGroupMetadataDescribeBillingGroupResponse,
} from "./billing-group-metadata-describe-billing-group-response.js";
import {
  billingGroupPropertiesDescribeBillingGroupResponseInternalSchema,
  billingGroupPropertiesDescribeBillingGroupResponseSchema,
  type BillingGroupPropertiesDescribeBillingGroupResponse,
} from "./billing-group-properties-describe-billing-group-response.js";

export type DescribeBillingGroupResponse = {
  billingGroupName?: string;
  billingGroupId?: string;
  billingGroupArn?: string;
  version?: number;
  billingGroupProperties?: BillingGroupPropertiesDescribeBillingGroupResponse;
  billingGroupMetadata?: BillingGroupMetadataDescribeBillingGroupResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeBillingGroupResponseProperties: s.Shape<DescribeBillingGroupResponse> = {
  billingGroupName: s.optional(s.string()),
  billingGroupId: s.optional(s.string()),
  billingGroupArn: s.optional(s.string()),
  version: s.optional(s.int()),
  billingGroupProperties: s.optional(
    s.lazy(() => billingGroupPropertiesDescribeBillingGroupResponseInternalSchema),
  ),
  billingGroupMetadata: s.optional(s.lazy(() => billingGroupMetadataDescribeBillingGroupResponseSchema)),
};

export const describeBillingGroupResponseInternalSchema: Schema<DescribeBillingGroupResponse> =
  s.object<DescribeBillingGroupResponse>(describeBillingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const describeBillingGroupResponseSchema: Schema<DescribeBillingGroupResponse> = s.lazySchema(() =>
  s.object<DescribeBillingGroupResponse>(
    {
      ...describeBillingGroupResponseProperties,
      billingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      billingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
      billingGroupProperties: s.optional(
        s.lazy(() => billingGroupPropertiesDescribeBillingGroupResponseSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
