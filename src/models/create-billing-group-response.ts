import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBillingGroupResponse = {
  billingGroupName?: string;
  billingGroupArn?: string;
  billingGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createBillingGroupResponseProperties: s.Shape<CreateBillingGroupResponse> = {
  billingGroupName: s.optional(s.string()),
  billingGroupArn: s.optional(s.string()),
  billingGroupId: s.optional(s.string()),
};

export const createBillingGroupResponseInternalSchema: Schema<CreateBillingGroupResponse> =
  s.object<CreateBillingGroupResponse>(createBillingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const createBillingGroupResponseSchema: Schema<CreateBillingGroupResponse> = s.lazySchema(() =>
  s.object<CreateBillingGroupResponse>(
    {
      ...createBillingGroupResponseProperties,
      billingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      billingGroupId: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9\\-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
