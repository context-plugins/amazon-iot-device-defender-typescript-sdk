import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListThingsInBillingGroupResponse = {
  things?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listThingsInBillingGroupResponseProperties: s.Shape<ListThingsInBillingGroupResponse> = {
  things: s.optional(s.array(s.string())),
  nextToken: s.optional(s.string()),
};

export const listThingsInBillingGroupResponseInternalSchema: Schema<ListThingsInBillingGroupResponse> =
  s.object<ListThingsInBillingGroupResponse>(listThingsInBillingGroupResponseProperties, {
    additionalProperties: s.json(),
  });

export const listThingsInBillingGroupResponseSchema: Schema<ListThingsInBillingGroupResponse> = s.lazySchema(
  () =>
    s.object<ListThingsInBillingGroupResponse>(
      {
        ...listThingsInBillingGroupResponseProperties,
        things: s.optional(
          s.array(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
        ),
      },
      { additionalProperties: s.json() },
    ),
);
