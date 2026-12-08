import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributePayloadInternalSchema,
  attributePayloadSchema,
  type AttributePayload,
} from "./attribute-payload.js";

export type ThingsRequest = {
  /** The name of the thing type associated with the new thing. */
  thingTypeName?: string;
  /** The attribute payload. */
  attributePayload?: AttributePayload;
  /** The name of the billing group the thing will be added to. */
  billingGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingsRequestProperties: s.Shape<ThingsRequest> = {
  thingTypeName: s.optional(s.string()),
  attributePayload: s.optional(s.lazy(() => attributePayloadInternalSchema)),
  billingGroupName: s.optional(s.string()),
};

export const thingsRequestInternalSchema: Schema<ThingsRequest> = s.object<ThingsRequest>(
  thingsRequestProperties,
  { additionalProperties: s.json() },
);

export const thingsRequestSchema: Schema<ThingsRequest> = s.lazySchema(() =>
  s.object<ThingsRequest>(
    {
      ...thingsRequestProperties,
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      attributePayload: s.optional(s.lazy(() => attributePayloadSchema)),
      billingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
