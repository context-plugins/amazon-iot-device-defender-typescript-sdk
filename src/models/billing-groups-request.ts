import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupPropertiesInternalSchema,
  billingGroupPropertiesSchema,
  type BillingGroupProperties,
} from "./billing-group-properties.js";
import { tagInternalSchema, tagSchema, type Tag } from "./tag.js";

export type BillingGroupsRequest = {
  /** The properties of a billing group. */
  billingGroupProperties?: BillingGroupProperties;
  /** Metadata which can be used to manage the billing group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingGroupsRequestProperties: s.Shape<BillingGroupsRequest> = {
  billingGroupProperties: s.optional(s.lazy(() => billingGroupPropertiesInternalSchema)),
  tags: s.optional(s.array(s.lazy(() => tagInternalSchema))),
};

export const billingGroupsRequestInternalSchema: Schema<BillingGroupsRequest> =
  s.object<BillingGroupsRequest>(billingGroupsRequestProperties, { additionalProperties: s.json() });

export const billingGroupsRequestSchema: Schema<BillingGroupsRequest> = s.lazySchema(() =>
  s.object<BillingGroupsRequest>(
    {
      ...billingGroupsRequestProperties,
      billingGroupProperties: s.optional(s.lazy(() => billingGroupPropertiesSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
