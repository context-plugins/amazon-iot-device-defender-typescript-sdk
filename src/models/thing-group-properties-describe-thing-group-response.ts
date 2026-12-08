import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributePayloadThingGroupPropertiesInternalSchema,
  attributePayloadThingGroupPropertiesSchema,
  type AttributePayloadThingGroupProperties,
} from "./attribute-payload-thing-group-properties.js";

export type ThingGroupPropertiesDescribeThingGroupResponse = {
  thingGroupDescription?: string;
  attributePayload?: AttributePayloadThingGroupProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupPropertiesDescribeThingGroupResponseProperties: s.Shape<ThingGroupPropertiesDescribeThingGroupResponse> =
  {
    thingGroupDescription: s.optional(s.string()),
    attributePayload: s.optional(s.lazy(() => attributePayloadThingGroupPropertiesInternalSchema)),
  };

export const thingGroupPropertiesDescribeThingGroupResponseInternalSchema: Schema<ThingGroupPropertiesDescribeThingGroupResponse> =
  s.object<ThingGroupPropertiesDescribeThingGroupResponse>(
    thingGroupPropertiesDescribeThingGroupResponseProperties,
    { additionalProperties: s.json() },
  );

export const thingGroupPropertiesDescribeThingGroupResponseSchema: Schema<ThingGroupPropertiesDescribeThingGroupResponse> =
  s.lazySchema(() =>
    s.object<ThingGroupPropertiesDescribeThingGroupResponse>(
      {
        ...thingGroupPropertiesDescribeThingGroupResponseProperties,
        thingGroupDescription: s.optional(
          s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*")),
        ),
        attributePayload: s.optional(s.lazy(() => attributePayloadThingGroupPropertiesSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
