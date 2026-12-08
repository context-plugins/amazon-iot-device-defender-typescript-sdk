import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";

export type AttributePayloadThingGroupProperties = {
  attributes?: Attributes;
  merge?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const attributePayloadThingGroupPropertiesProperties: s.Shape<AttributePayloadThingGroupProperties> = {
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  merge: s.optional(s.boolean()),
};

export const attributePayloadThingGroupPropertiesInternalSchema: Schema<AttributePayloadThingGroupProperties> =
  s.object<AttributePayloadThingGroupProperties>(attributePayloadThingGroupPropertiesProperties, {
    additionalProperties: s.json(),
  });

export const attributePayloadThingGroupPropertiesSchema: Schema<AttributePayloadThingGroupProperties> =
  s.lazySchema(() =>
    s.object<AttributePayloadThingGroupProperties>(
      {
        ...attributePayloadThingGroupPropertiesProperties,
        attributes: s.optional(s.lazy(() => attributesSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
