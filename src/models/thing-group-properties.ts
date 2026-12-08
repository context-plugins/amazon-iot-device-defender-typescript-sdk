import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributePayloadThingGroupPropertiesInternalSchema,
  attributePayloadThingGroupPropertiesSchema,
  type AttributePayloadThingGroupProperties,
} from "./attribute-payload-thing-group-properties.js";

/** Thing group properties. */
export type ThingGroupProperties = {
  thingGroupDescription?: string;
  attributePayload?: AttributePayloadThingGroupProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingGroupPropertiesProperties: s.Shape<ThingGroupProperties> = {
  thingGroupDescription: s.optional(s.string()),
  attributePayload: s.optional(s.lazy(() => attributePayloadThingGroupPropertiesInternalSchema)),
};

export const thingGroupPropertiesInternalSchema: Schema<ThingGroupProperties> =
  s.object<ThingGroupProperties>(thingGroupPropertiesProperties, { additionalProperties: s.json() });

export const thingGroupPropertiesSchema: Schema<ThingGroupProperties> = s.lazySchema(() =>
  s.object<ThingGroupProperties>(
    {
      ...thingGroupPropertiesProperties,
      thingGroupDescription: s.optional(s.string().check(s.maxLength(2028), s.pattern("[\\p{Graph}\\x20]*"))),
      attributePayload: s.optional(s.lazy(() => attributePayloadThingGroupPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
