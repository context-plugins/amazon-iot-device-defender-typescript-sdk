import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupsAddThingToBillingGroupRequest = {
  /**
   * <p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take
   * several seconds for the detachment to propagate.</p> </note>
   */
  billingGroupName?: string;
  /** The ARN of the billing group. */
  billingGroupArn?: string;
  /** The name of the thing to be added to the billing group. */
  thingName?: string;
  /** The ARN of the thing to be added to the billing group. */
  thingArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingGroupsAddThingToBillingGroupRequestProperties: s.Shape<BillingGroupsAddThingToBillingGroupRequest> =
  {
    billingGroupName: s.optional(s.string()),
    billingGroupArn: s.optional(s.string()),
    thingName: s.optional(s.string()),
    thingArn: s.optional(s.string()),
  };

export const billingGroupsAddThingToBillingGroupRequestInternalSchema: Schema<BillingGroupsAddThingToBillingGroupRequest> =
  s.object<BillingGroupsAddThingToBillingGroupRequest>(billingGroupsAddThingToBillingGroupRequestProperties, {
    additionalProperties: s.json(),
  });

export const billingGroupsAddThingToBillingGroupRequestSchema: Schema<BillingGroupsAddThingToBillingGroupRequest> =
  s.lazySchema(() =>
    s.object<BillingGroupsAddThingToBillingGroupRequest>(
      {
        ...billingGroupsAddThingToBillingGroupRequestProperties,
        billingGroupName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
        thingName: s.optional(
          s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );
