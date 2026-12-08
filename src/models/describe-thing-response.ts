import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";

/** The output from the DescribeThing operation. */
export type DescribeThingResponse = {
  defaultClientId?: string;
  thingName?: string;
  thingId?: string;
  thingArn?: string;
  thingTypeName?: string;
  attributes?: Attributes;
  version?: number;
  billingGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const describeThingResponseProperties: s.Shape<DescribeThingResponse> = {
  defaultClientId: s.optional(s.string()),
  thingName: s.optional(s.string()),
  thingId: s.optional(s.string()),
  thingArn: s.optional(s.string()),
  thingTypeName: s.optional(s.string()),
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  version: s.optional(s.int()),
  billingGroupName: s.optional(s.string()),
};

export const describeThingResponseInternalSchema: Schema<DescribeThingResponse> =
  s.object<DescribeThingResponse>(describeThingResponseProperties, { additionalProperties: s.json() });

export const describeThingResponseSchema: Schema<DescribeThingResponse> = s.lazySchema(() =>
  s.object<DescribeThingResponse>(
    {
      ...describeThingResponseProperties,
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      attributes: s.optional(s.lazy(() => attributesSchema)),
      billingGroupName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
