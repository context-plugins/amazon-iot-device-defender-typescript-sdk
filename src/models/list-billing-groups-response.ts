import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupNameAndArnInternalSchema,
  groupNameAndArnSchema,
  type GroupNameAndArn,
} from "./group-name-and-arn.js";

export type ListBillingGroupsResponse = {
  billingGroups?: GroupNameAndArn[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBillingGroupsResponseProperties: s.Shape<ListBillingGroupsResponse> = {
  billingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnInternalSchema))),
  nextToken: s.optional(s.string()),
};

export const listBillingGroupsResponseInternalSchema: Schema<ListBillingGroupsResponse> =
  s.object<ListBillingGroupsResponse>(listBillingGroupsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listBillingGroupsResponseSchema: Schema<ListBillingGroupsResponse> = s.lazySchema(() =>
  s.object<ListBillingGroupsResponse>(
    {
      ...listBillingGroupsResponseProperties,
      billingGroups: s.optional(s.array(s.lazy(() => groupNameAndArnSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
