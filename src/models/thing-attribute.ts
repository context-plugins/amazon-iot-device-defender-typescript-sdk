import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesInternalSchema, attributesSchema, type Attributes } from "./attributes.js";

/**
 * The properties of the thing, including thing name, thing type name, and a list of thing
 * attributes.
 */
export type ThingAttribute = {
  thingName?: string;
  thingTypeName?: string;
  thingArn?: string;
  attributes?: Attributes;
  version?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const thingAttributeProperties: s.Shape<ThingAttribute> = {
  thingName: s.optional(s.string()),
  thingTypeName: s.optional(s.string()),
  thingArn: s.optional(s.string()),
  attributes: s.optional(s.lazy(() => attributesInternalSchema)),
  version: s.optional(s.int()),
};

export const thingAttributeInternalSchema: Schema<ThingAttribute> = s.object<ThingAttribute>(
  thingAttributeProperties,
  { additionalProperties: s.json() },
);

export const thingAttributeSchema: Schema<ThingAttribute> = s.lazySchema(() =>
  s.object<ThingAttribute>(
    {
      ...thingAttributeProperties,
      thingName: s.optional(s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+"))),
      thingTypeName: s.optional(
        s.string().check(s.minLength(1), s.maxLength(128), s.pattern("[a-zA-Z0-9:_-]+")),
      ),
      attributes: s.optional(s.lazy(() => attributesSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
